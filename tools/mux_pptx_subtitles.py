"""Align PowerPoint subtitles to a rendered MP4, or export an MP4 track as WebVTT.

Requires Python 3.10+, FFmpeg, and FFprobe. Run with --help for example commands.
"""

import argparse
from array import array
from bisect import bisect_right
from contextlib import contextmanager
from dataclasses import dataclass
import json
from math import sqrt
from pathlib import Path
import posixpath
import re
import shutil
from statistics import median
import subprocess
import sys
from tempfile import NamedTemporaryFile
from xml.etree import ElementTree as ET
from zipfile import BadZipFile, ZipFile


PRESENTATION = '{http://schemas.openxmlformats.org/presentationml/2006/main}'
RELATIONSHIP = '{http://schemas.openxmlformats.org/officeDocument/2006/relationships}'
SAMPLE_RATE = 2000
ENVELOPE_STEP = SAMPLE_RATE // 100
CUE_TIMING = re.compile(r'((?:\d+:)?\d{2}:\d{2}\.\d{3})\s+-->\s+((?:\d+:)?\d{2}:\d{2}\.\d{3})(?:\s+.*)?')


@dataclass
class Cue:
    start: int
    end: int
    text: str


@dataclass
class Audio:
    samples: array
    frame_starts: list[float]
    timestamp_offsets: list[float]

    def timestamp(self, decoded_ms: float) -> float:
        index = max(0, bisect_right(self.frame_starts, decoded_ms) - 1)
        return decoded_ms + self.timestamp_offsets[index]


def command(args: list[str], stdin: bytes | None = None) -> bytes:
    result = subprocess.run(args, input=stdin, capture_output=True, check=False)
    if result.returncode:
        raise ValueError(result.stderr.decode('utf-8', errors='replace').strip())
    return result.stdout


def relationships(archive: ZipFile, part: str) -> dict[str, str]:
    folder, filename = posixpath.split(part)
    path = posixpath.join(folder, '_rels', f'{filename}.rels')
    return {
        rel.attrib['Id']: posixpath.normpath(posixpath.join(folder, rel.attrib['Target'])).lstrip('/')
        for rel in ET.fromstring(archive.read(path)) if rel.get('TargetMode') != 'External'
    }


def milliseconds(timestamp: str) -> int:
    whole, fraction = timestamp.split('.')
    seconds = 0
    for field in whole.split(':'):
        seconds = seconds * 60 + int(field)
    return 1000 * seconds + int(fraction)


def vtt_timestamp(time: int) -> str:
    seconds, fraction = divmod(time, 1000)
    minutes, seconds = divmod(seconds, 60)
    hours, minutes = divmod(minutes, 60)
    return f'{hours:02}:{minutes:02}:{seconds:02}.{fraction:03}'


def read_cues(data: bytes) -> list[Cue]:
    header, *blocks = re.split(r'\n[ \t]*\n', data.decode('utf-8-sig').replace('\r\n', '\n').strip())
    if not header.startswith('WEBVTT'):
        raise ValueError('The subtitle track is not WebVTT.')
    cues = []
    for block in blocks:
        lines = block.splitlines()
        if lines[0].split()[0] in ('NOTE', 'STYLE', 'REGION'):
            continue
        timing_index = 0 if '-->' in lines[0] else 1
        timing = CUE_TIMING.fullmatch(lines[timing_index]) if timing_index < len(lines) else None
        text = '\n'.join(line.rstrip() for line in lines[timing_index + 1:])
        if not timing or not text:
            raise ValueError(f'Invalid WebVTT cue: {lines[0]}')
        start, end = map(milliseconds, timing.groups())
        cues.append(Cue(start, end, text))
    return cues


def webvtt(cues: list[Cue]) -> bytes:
    blocks = [f'{vtt_timestamp(cue.start)} --> {vtt_timestamp(cue.end)}\n{cue.text}' for cue in cues]
    return ('WEBVTT\n\n' + '\n\n'.join(blocks) + '\n').encode('utf-8')


def timed_slides(archive: ZipFile):
    part = 'ppt/presentation.xml'
    deck = ET.fromstring(archive.read(part))
    rels = relationships(archive, part)
    slides = deck.find(PRESENTATION + 'sldIdLst')
    if slides is None:
        raise ValueError('The presentation has no slides.')
    start = 0
    for index, ref in enumerate(slides, 1):
        part = rels[ref.attrib[RELATIONSHIP + 'id']]
        slide = ET.fromstring(archive.read(part))
        if slide.get('show') == '0':
            continue
        transition = next(slide.iter(PRESENTATION + 'transition'), None)
        if transition is None or transition.get('advTm') is None:
            raise ValueError(f'Slide {index} has no recorded advance timing.')
        yield index, start, part, slide
        start += int(transition.attrib['advTm'])


def subtitled_media(archive: ZipFile, part: str, slide: ET.Element, index: int):
    rels = relationships(archive, part)
    clips = []
    for picture in slide.iter(PRESENTATION + 'pic'):
        track_ids = [element.get(RELATIONSHIP + 'embed') for element in picture.iter() if element.tag.endswith('}track')]
        if not track_ids:
            continue
        reference = next(element for element in picture.iter() if element.tag.endswith('}media'))
        media_path = rels[reference.attrib[RELATIONSHIP + 'embed']]
        tracks = [read_cues(archive.read(rels[track_id])) for track_id in dict.fromkeys(track_ids)]
        if any(track != tracks[0] for track in tracks[1:]):
            print(f'Slide {index} has different subtitle tracks. Using the first attached track.', file=sys.stderr)
        clips.append((media_path, tracks[0]))
    if len(clips) > 1:
        raise ValueError(f'Slide {index} has more than one subtitled media object.')
    return clips[0] if clips else None


def decode_audio(path: Path) -> Audio:
    samples = array('h', command([
        'ffmpeg', '-v', 'error', '-i', str(path), '-map', '0:a:0', '-ac', '1',
        '-ar', str(SAMPLE_RATE), '-f', 's16le', '-',
    ]))
    if sys.byteorder != 'little':
        samples.byteswap()
    info = json.loads(command([
        'ffprobe', '-v', 'error', '-select_streams', 'a:0', '-show_entries',
        'stream=sample_rate:frame=pts_time,nb_samples', '-of', 'json', str(path),
    ]))
    rate = int(info['streams'][0]['sample_rate'])
    starts, offsets = [], []
    decoded_samples = 0
    # PowerPoint may give AAC frames different durations from their decoded sample counts.
    for frame in info['frames']:
        decoded_ms = decoded_samples * 1000 / rate
        starts.append(decoded_ms)
        offsets.append(float(frame['pts_time']) * 1000 - decoded_ms)
        decoded_samples += int(frame['nb_samples'])
    if abs(decoded_samples / rate - len(samples) / SAMPLE_RATE) > 0.002:
        raise ValueError(f'Could not match decoded audio to frame timestamps in {path.name}.')
    return Audio(samples, starts, offsets)


def envelope(samples: array) -> list[float]:
    levels = [sqrt(sum(value * value for value in samples[i:i + ENVELOPE_STEP]) / ENVELOPE_STEP)
              for i in range(0, len(samples), ENVELOPE_STEP)]
    return [following - previous for previous, following in zip(levels, levels[1:])]


def find_match(reference, target, center: int, radius: int) -> tuple[int, float]:
    reference_energy = sum(value * value for value in reference)
    best_position, best_score = -1, -1.0
    for position in range(max(0, center - radius), min(center + radius + 1, len(target) - len(reference) + 1)):
        candidate = target[position:position + len(reference)]
        energy = sum(value * value for value in candidate)
        if energy and reference_energy:
            score = sum(a * b for a, b in zip(reference, candidate)) / sqrt(reference_energy * energy)
            if score > best_score:
                best_position, best_score = position, score
    return best_position, best_score


def align_audio(source: Audio, target: Audio, target_envelope: list[float], estimate: float):
    source_envelope = envelope(source.samples)
    raw_offset = estimate
    anchors = []
    # Match changes in loudness, then refine each match against the waveform.
    for base in range(0, len(source_envelope) - 95, 165):
        candidates = range(base, min(base + 75, len(source_envelope) - 94), 10)
        step = max(candidates, key=lambda i: sum(value * value for value in source_envelope[i:i + 90]))
        reference = source_envelope[step:step + 90]
        expected = round(raw_offset / 10) + step
        rough_position, rough_score = find_match(reference, target_envelope, expected, 55 if anchors else 250)
        if rough_score < 0.34:
            continue
        begin = step * ENVELOPE_STEP
        window = source.samples[begin:begin + 7 * SAMPLE_RATE // 10]
        position, score = find_match(window, target.samples, rough_position * ENVELOPE_STEP, 3 * ENVELOPE_STEP)
        candidate_offset = (position - begin) * 1000 / SAMPLE_RATE
        if score < 0.58 or (anchors and abs(candidate_offset - raw_offset) > 320):
            continue
        raw_offset = candidate_offset
        source_time = source.timestamp(step * 10 + 350)
        target_time = target.timestamp(position * 1000 / SAMPLE_RATE + 350)
        if not anchors or target_time > anchors[-1][1]:
            anchors.append((source_time, target_time, raw_offset))
    if len(anchors) < 2:
        raise ValueError(f'Insufficient matching audio near {estimate / 1000:.2f} seconds.')

    def translate(source_time: int) -> int:
        index = bisect_right(anchors, (source_time, float('inf')))
        if index in (0, len(anchors)):
            start, target_start, _ = anchors[0 if index == 0 else -1]
            return round(target_start + source_time - start)
        start, target_start, _ = anchors[index - 1]
        end, target_end, _ = anchors[index]
        return round(target_start + (source_time - start) * (target_end - target_start) / (end - start))

    return translate, median(anchor[2] for anchor in anchors)


def align_cues(deck: Path, video: Path, local_media: Path) -> list[Cue]:
    target = decode_audio(video)
    target_envelope = envelope(target.samples)
    cues = []
    correction = 0.0
    with ZipFile(deck) as archive:
        for index, start, part, slide in timed_slides(archive):
            clip = subtitled_media(archive, part, slide, index)
            if clip is None:
                continue
            media_path, source_cues = clip
            with archive.open(media_path) as source, local_media.open('wb') as destination:
                shutil.copyfileobj(source, destination)
            try:
                translate, raw_offset = align_audio(decode_audio(local_media), target, target_envelope, start + correction)
            except ValueError as error:
                raise ValueError(f'Slide {index}: {error}') from error
            correction = raw_offset - start
            cues.extend(Cue(max(0, translate(cue.start)), translate(cue.end), cue.text) for cue in source_cues)
    if not cues:
        raise ValueError('No embedded WebVTT cues were found in the deck.')
    duration = command([
        'ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=duration',
        '-of', 'default=noprint_wrappers=1:nokey=1', str(video),
    ])
    video_end = int(float(duration) * 1000)
    for index, cue in enumerate(cues):
        next_start = cues[index + 1].start if index + 1 < len(cues) else video_end
        cue.end = min(cue.end, next_start, video_end)
        if cue.start >= cue.end:
            raise ValueError(f'Cue {index + 1} has no duration after alignment.')
    return cues


def extract(video: Path, track: int) -> bytes:
    return command(['ffmpeg', '-v', 'error', '-i', str(video), '-map', f'0:s:{track}', '-f', 'webvtt', '-'])


@contextmanager
def temporary_path(directory: Path, suffix: str):
    with NamedTemporaryFile(prefix='.pptx-subtitles-', suffix=suffix, dir=directory, delete=False) as file:
        path = Path(file.name)
    try:
        yield path
    finally:
        path.unlink(missing_ok=True)


def mux(args: argparse.Namespace) -> int:
    output = args.output.absolute()
    if output.exists():
        raise FileExistsError(output)
    with temporary_path(output.parent, '.media') as local_media:
        cues = align_cues(args.deck, args.video, local_media)
    with temporary_path(output.parent, '.mp4') as staged:
        command([
            'ffmpeg', '-v', 'error', '-y', '-i', str(args.video), '-f', 'webvtt', '-i', 'pipe:0',
            '-map', '0:v:0', '-map', '0:a', '-map', '1:s:0', '-c:v', 'copy', '-c:a', 'copy',
            '-c:s', 'mov_text', '-metadata:s:s:0', f'language={args.language}',
            '-metadata:s:s:0', f'handler_name={args.label}', '-disposition:s:0', 'default',
            '-movflags', '+faststart', str(staged),
        ], stdin=webvtt(cues))
        if read_cues(extract(staged, 0)) != cues:
            raise ValueError('The MP4 subtitle track did not preserve the aligned cues.')
        destination = output.open('xb')
        try:
            with destination, staged.open('rb') as source:
                shutil.copyfileobj(source, destination)
        except BaseException:
            output.unlink(missing_ok=True)
            raise
    return len(cues)


def main() -> int:
    parser = argparse.ArgumentParser(
        description=__doc__.splitlines()[0],
        epilog='Example: %(prog)s mux source.pptx rendered.mp4 captioned.mp4',
    )
    commands = parser.add_subparsers(dest='action', required=True)
    embed = commands.add_parser('mux', help='Align PPTX cues by matching narration audio and embed them in the MP4.')
    embed.add_argument('deck', type=Path, help='Original timed PowerPoint with attached WebVTT tracks')
    embed.add_argument('video', type=Path, help='Rendered MP4 with narration and without burned-in subtitles')
    embed.add_argument('output', type=Path, help='New MP4 file in an existing directory')
    embed.add_argument('--language', default='ces', help='ISO 639-2 subtitle language (default: ces)')
    embed.add_argument('--label', default='Čeština', help='Player label for the subtitle track (default: Čeština)')
    export = commands.add_parser('extract', help='Export an MP4 subtitle track as WebVTT.')
    export.add_argument('video', type=Path)
    export.add_argument('output', type=Path, help='New WebVTT file')
    export.add_argument('--track', type=int, default=0, help='Zero-based subtitle track index (default: 0)')
    args = parser.parse_args()
    try:
        if args.action == 'mux':
            count = mux(args)
        else:
            if args.track < 0:
                raise ValueError('The subtitle track index must be nonnegative.')
            data = extract(args.video, args.track)
            count = len(read_cues(data))
            with args.output.open('xb') as destination:
                destination.write(data)
    except (BadZipFile, KeyError, OSError, ValueError) as error:
        parser.exit(1, f'Error: {error}\n')
    print(f'{args.output}: {count} subtitle cues')
    return 0


if __name__ == '__main__':
    sys.exit(main())
