# AI watermark

A small Windows C# console app using ImageMagick (`magick.exe` on PATH).

## Build

With the .NET 10 SDK installed, run from this directory:

```powershell
dotnet publish -c Release -r win-x64 --self-contained false -p:PublishSingleFile=true -o dist
```

The resulting `dist\AiWatermark.exe` needs the .NET 10 runtime. For a larger,
self-contained executable that runs without .NET installed, change
`--self-contained false` to `--self-contained true`.

## Use

Drag one or more images onto `AiWatermark.exe` in Explorer. The app exits
without pausing by default. Use `--pause` to keep the console open until a key is pressed.

The embedded badge is 64 x 40 pixels and says **AI**. To use your own artwork,
put `watermark.png` beside the executable, or specify it on the command line:

```powershell
.\AiWatermark.exe 'C:\Images\first.jpg' 'C:\Images\second.png'
.\AiWatermark.exe --watermark 'C:\Art\ai-label.png' --padding 8 'C:\Images\first.jpg'
.\AiWatermark.exe --corner bottom-right 'C:\Images\first.jpg'
```

The watermark keeps its original pixel size and transparency. It is composited
in the top-right corner by default. Use `--corner top-left`, `--corner top-right`,
`--corner bottom-left`, or `--corner bottom-right` to choose a corner.
The default margin is 12 pixels. The margin shrinks if
needed to fit; targets smaller than the watermark are skipped.

**Files are overwritten in place.** Each result is written to a temporary file
in the same directory, then replaces the original after successful conversion.
There are no backups. Lossy formats such as JPEG are re-encoded. Applying the
app twice overlays the watermark twice.

Supported extensions: PNG, JPG/JPEG, WebP, GIF, BMP, TIF/TIFF, AVIF, HEIC/HEIF,
JXL, and JP2, subject to your ImageMagick installation's format support.
Animated and multipage files are rejected. A failed image does not stop the
remaining images; the app exits with code 1 if any image fails, or 0 on success.
Duplicate paths in a single invocation are processed once.

Use `--help` for usage, `--pause` to enable the close prompt, and `--` before
filenames beginning with a dash. `--no-pause` is still accepted for compatibility.
