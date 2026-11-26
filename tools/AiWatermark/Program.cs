using System.Diagnostics;
using System.Globalization;
using System.Reflection;

internal static class Program
{
    private const string Usage = """
        AiWatermark.exe [--watermark logo.png] [--corner top-right] [--padding 12] [--pause] image1.jpg image2.png
        --watermark Specifies an optional custom image, otherwise a 64x40 SVG badge is used
        --corner top-left, top-right (default), bottom-left, bottom-right

        Watermarks images in place, no backups are made
        """;

    public static async Task<int> Main(string[] args)
    {
        var pause = false;
        var exitCode = 0;
        string? workingDirectory = null;
        try
        {
            var images = new List<string>();
            string? watermark = null;
            var padding = 12;
            var gravity = "southwest";
            var positionalOnly = false;
            for (var i = 0; i < args.Length; i++)
            {
                var arg = args[i];
                if (positionalOnly)
                    images.Add(arg);
                else if (arg == "--")
                    positionalOnly = true;
                else if (arg is "--help" or "-h")
                {
                    Console.WriteLine(Usage);
                    return 0;
                }
                else if (arg == "--no-pause")
                    pause = false;
                else if (arg == "--pause")
                    pause = true;
                else if (arg == "--corner")
                {
                    if (++i == args.Length)
                        throw new ArgumentException("--corner needs top-left, top-right, bottom-left, or bottom-right.");
                    gravity = args[i].ToLowerInvariant() switch
                    {
                        "top-left" => "northwest",
                        "top-right" => "northeast",
                        "bottom-left" => "southwest",
                        "bottom-right" => "southeast",
                        _ => throw new ArgumentException($"Invalid corner: {args[i]}. Use top-left, top-right, bottom-left, or bottom-right.")
                    };
                }
                else if (arg == "--watermark")
                {
                    if (++i == args.Length)
                        throw new ArgumentException("--watermark needs a file path.");
                    watermark = Path.GetFullPath(args[i]);
                }
                else if (arg == "--padding")
                {
                    if (++i == args.Length || !int.TryParse(args[i], NumberStyles.None,
                            CultureInfo.InvariantCulture, out padding) || padding < 0)
                        throw new ArgumentException("--padding needs a nonnegative whole number.");
                }
                else if (arg.StartsWith('-'))
                    throw new ArgumentException($"Unknown option: {arg}");
                else
                    images.Add(arg);
            }

            if (images.Count == 0)
            {
                Console.WriteLine(Usage);
                return args.Length == 0 ? 0 : 1;
            }

            workingDirectory = Path.Combine(Path.GetTempPath(), $"AiWatermark-{Guid.NewGuid():N}");
            Directory.CreateDirectory(workingDirectory);
            var adjacentWatermark = Path.Combine(AppContext.BaseDirectory, "watermark.png");
            watermark ??= File.Exists(adjacentWatermark) ? adjacentWatermark : null;
            if (watermark is null)
            {
                watermark = Path.Combine(workingDirectory, "watermark.svg");
                await using var resource = Assembly.GetExecutingAssembly()
                    .GetManifestResourceStream("AiWatermark.watermark.svg")
                    ?? throw new InvalidOperationException("The embedded watermark is missing.");
                await using var destination = File.Create(watermark);
                await resource.CopyToAsync(destination);
            }

            if (!File.Exists(watermark))
                throw new FileNotFoundException("Watermark not found.", watermark);

            var watermarkSize = await ReadSize(watermark);
            // Render the badge once for the whole batch.
            var renderedWatermark = Path.Combine(workingDirectory, "watermark.png");
            await Magick("-background", "none", watermark, renderedWatermark);
            var processed = 0;
            var seen = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
            foreach (var image in images)
            {
                string? temporaryOutput = null;
                try
                {
                    var path = Path.GetFullPath(image);
                    if (!seen.Add(path))
                        continue;
                    if (!File.Exists(path))
                        throw new FileNotFoundException("Image not found.", path);
                    if (string.Equals(path, watermark, StringComparison.OrdinalIgnoreCase))
                        throw new ArgumentException("The watermark cannot also be a target image.");
                    var extension = Path.GetExtension(path).ToLowerInvariant();
                    if (extension is not (".png" or ".jpg" or ".jpeg" or ".webp" or ".gif" or
                        ".bmp" or ".tif" or ".tiff" or ".avif" or ".heic" or ".heif" or ".jxl" or ".jp2"))
                        throw new ArgumentException($"Unsupported image extension: {extension}");

                    var size = await ReadSize(path);
                    if (watermarkSize.Width > size.Width || watermarkSize.Height > size.Height)
                        throw new ArgumentException("The watermark is larger than this image.");

                    var x = Math.Min(padding, size.Width - watermarkSize.Width);
                    var y = Math.Min(padding, size.Height - watermarkSize.Height);
                    temporaryOutput = Path.Combine(Path.GetDirectoryName(path)!,
                        $".ai-watermark-{Guid.NewGuid():N}{extension}");
                    await Magick(path, "-colorspace", "sRGB", renderedWatermark,
                        "-gravity", gravity, "-geometry", $"+{x}+{y}",
                        "-compose", "over", "-composite", temporaryOutput);
                    if (!File.Exists(temporaryOutput) || new FileInfo(temporaryOutput).Length == 0)
                        throw new IOException("ImageMagick did not produce an output image.");

                    // Same-directory replacement keeps the original intact if conversion fails.
                    File.Replace(temporaryOutput, path, null);
                    processed++;
                    Console.WriteLine($"Watermarked: {path}");
                }
                catch (Exception error)
                {
                    Console.Error.WriteLine($"Failed: {image}{Environment.NewLine}  {error.Message}");
                    exitCode = 1;
                }
                finally
                {
                    if (temporaryOutput is not null)
                        DeleteTemporaryFile(temporaryOutput);
                }
            }
            Console.WriteLine($"Finished: {processed} image(s) watermarked.");
        }
        catch (Exception error)
        {
            Console.Error.WriteLine(error.Message);
            exitCode = 1;
        }
        finally
        {
            if (workingDirectory is not null)
            {
                try { Directory.Delete(workingDirectory, recursive: true); }
                catch (Exception error) { Console.Error.WriteLine($"Could not clean up {workingDirectory}: {error.Message}"); }
            }
            if (pause && !Console.IsInputRedirected)
            {
                Console.WriteLine("Press any key to close...");
                Console.ReadKey(intercept: true);
            }
        }
        return exitCode;
    }

    private static async Task<(int Width, int Height)> ReadSize(string path)
    {
        var output = await Magick("identify", "-ping", "-format", "%w %h\\n", path);
        var frames = output.Split('\n', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries);
        if (frames.Length != 1)
            throw new ArgumentException("Only single-frame images are supported (no animation or multiple pages).");
        var dimensions = frames[0].Split(' ', StringSplitOptions.RemoveEmptyEntries);
        if (dimensions.Length != 2 ||
            !int.TryParse(dimensions[0], out var width) || !int.TryParse(dimensions[1], out var height) ||
            width <= 0 || height <= 0)
            throw new IOException("Could not read the image dimensions.");
        return (width, height);
    }

    private static async Task<string> Magick(params string[] arguments)
    {
        var start = new ProcessStartInfo("magick.exe")
        {
            UseShellExecute = false,
            CreateNoWindow = true,
            RedirectStandardOutput = true,
            RedirectStandardError = true
        };
        foreach (var argument in arguments)
            start.ArgumentList.Add(argument);
        using var process = Process.Start(start)
            ?? throw new IOException("Could not start magick.exe. Ensure ImageMagick is on PATH.");
        var output = process.StandardOutput.ReadToEndAsync();
        var error = process.StandardError.ReadToEndAsync();
        await process.WaitForExitAsync();
        var errorText = (await error).Trim();
        if (process.ExitCode != 0)
            throw new IOException($"ImageMagick exited with code {process.ExitCode}: {errorText}");
        if (errorText.Length != 0)
            Console.Error.WriteLine(errorText);
        return await output;
    }

    private static void DeleteTemporaryFile(string path)
    {
        try { File.Delete(path); }
        catch (Exception error) { Console.Error.WriteLine($"Could not clean up {path}: {error.Message}"); }
    }
}
