using System.Net;
using System.Diagnostics;
using System.Globalization;
using System.Text;
using System.Text.Json;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Metadata;
#if BACKEND
using Nestor.Data;
#else
using Yourchance.Game.API.Data;
#endif

if (args.Length != 2)
{
    Console.Error.WriteLine("Použití: SchemaExport <výstupní adresář> <Graphviz dot>");
    return 1;
}

var outputDirectory = Path.GetFullPath(args[0]);
Directory.CreateDirectory(outputDirectory);

// Pouze sestavení modelu: aplikace, připojení k DB ani migrace se nespouštějí.
const string connection = "Host=localhost;Database=schema_documentation;Username=schema_documentation";
#if BACKEND
using var backend = new NestorDbContext(new DbContextOptionsBuilder<NestorDbContext>()
    .UseNpgsql(connection, options => options.UseNodaTime()).Options);
Export(backend, "backend", "Nestor+ — databáze backendu (bez Hangfire)");
#else
using var game = new GameDbContext(new DbContextOptionsBuilder<GameDbContext>()
    .UseNpgsql(connection).UseSnakeCaseNamingConvention().Options);
Export(game, "game", "Nestor+ — databáze hry");
#endif
return 0;

void Export(DbContext context, string name, string title)
{
    var relationalModel = context.GetService<IDesignTimeModel>().Model.GetRelationalModel();
    var tables = relationalModel.Tables
        .Where(table => !string.Equals(table.Schema, "hangfire", StringComparison.OrdinalIgnoreCase))
        .OrderBy(table => table.Schema, StringComparer.Ordinal)
        .ThenBy(table => table.Name, StringComparer.Ordinal).ToArray();
    var ids = tables.Select((table, index) => (table, id: $"t{index}"))
        .ToDictionary(item => item.table, item => item.id);
    var publicTables = tables.Where(table => table.Schema is null or "public")
        .ToDictionary(table => ids[table], table => table.Name);
    var useRadialLayout = name == "backend" && publicTables.ContainsValue("AspNetUsers");
    var useGameLayout = name == "game" && publicTables.ContainsValue("game_definitions");
    var useFacingPorts = useRadialLayout || useGameLayout;
    var data = tables.Select(table => new
    {
        schema = table.Schema ?? "public",
        name = table.Name,
        columns = table.Columns.OrderBy(column => column.Name, StringComparer.Ordinal)
            .Select(column => new { name = column.Name, type = column.StoreType, nullable = column.IsNullable }),
        primaryKey = table.PrimaryKey?.Columns.Select(column => column.Name).ToArray() ?? [],
        uniqueConstraints = table.UniqueConstraints.OrderBy(key => key.Name, StringComparer.Ordinal)
            .Select(key => new { name = key.Name, columns = key.Columns.Select(column => column.Name) }),
        indexes = table.Indexes.OrderBy(index => index.Name, StringComparer.Ordinal)
            .Select(index => new { name = index.Name, unique = index.IsUnique, columns = index.Columns.Select(column => column.Name), filter = index.Filter }),
        foreignKeys = table.ForeignKeyConstraints.OrderBy(key => key.Name, StringComparer.Ordinal).Select(key => new
        {
            name = key.Name,
            columns = key.Columns.Select(column => column.Name),
            principalSchema = key.PrincipalTable.Schema ?? "public",
            principalTable = key.PrincipalTable.Name,
            principalColumns = key.PrincipalColumns.Select(column => column.Name),
            onDelete = key.OnDeleteAction.ToString()
        })
    }).ToArray();
    File.WriteAllText(Path.Combine(outputDirectory, $"{name}-schema.json"),
        JsonSerializer.Serialize(data, new JsonSerializerOptions { WriteIndented = true }) + "\n", new UTF8Encoding(false));

    var dot = new StringBuilder();
    dot.AppendLine("// Generováno z aktuálního relačního modelu EF Core; neupravovat ručně.");
    dot.AppendLine("digraph schema {");
    dot.AppendLine("  graph [rankdir=LR, bgcolor=\"white\", pad=0.2, nodesep=0.25, ranksep=0.65, splines=polyline, fontname=\"Arial\", fontsize=16, labelloc=t, outputorder=edgesfirst];");
    dot.AppendLine($"  label={Quote(title)};");
    dot.AppendLine("  node [shape=plain, fontname=\"Arial\", fontsize=10];");
    dot.AppendLine("  edge [color=\"#64748b\", arrowsize=0.65, penwidth=0.8];");
    dot.AppendLine("  legend [label=<<TABLE BORDER=\"0\" CELLBORDER=\"0\" CELLPADDING=\"3\"><TR><TD ALIGN=\"LEFT\"><B>Legenda</B></TD></TR><TR><TD ALIGN=\"LEFT\">PK = primární klíč; FK = cizí klíč; UQ = jedinečný klíč/index</TD></TR><TR><TD ALIGN=\"LEFT\">? = povoleno NULL; bez ? = NOT NULL</TD></TR><TR><TD ALIGN=\"LEFT\">Šipka: sloupec FK → odkazovaný klíč (bez domýšlených vazeb)</TD></TR><TR><TD ALIGN=\"LEFT\">timestamptz = timestamp with time zone; varchar = character varying</TD></TR></TABLE>>];");

    foreach (var table in tables)
    {
        var primaryColumns = table.PrimaryKey?.Columns.ToHashSet() ?? [];
        var foreignColumns = table.ForeignKeyConstraints.SelectMany(key => key.Columns).ToHashSet();
        var uniqueGroups = table.UniqueConstraints.Where(key => key != table.PrimaryKey)
            .Select(key => key.Columns.Select(column => column.Name).ToArray())
            .Concat(table.Indexes.Where(index => index.IsUnique)
                .Select(index => index.Columns.Select(column => column.Name).ToArray()))
            .DistinctBy(columns => string.Join("\0", columns)).ToArray();
        var singleUniqueColumns = uniqueGroups.Where(columns => columns.Length == 1)
            .Select(columns => columns[0]).ToHashSet(StringComparer.Ordinal);
        var columns = table.Columns.OrderByDescending(column => primaryColumns.Contains(column))
            .ThenByDescending(column => foreignColumns.Contains(column))
            .ThenBy(column => column.Name, StringComparer.Ordinal).ToArray();

        dot.AppendLine($"  {ids[table]} [label=<<TABLE BORDER=\"0\" CELLBORDER=\"1\" CELLSPACING=\"0\" CELLPADDING=\"{(useFacingPorts ? 2 : 4)}\" COLOR=\"#cbd5e1\">");
        dot.AppendLine($"    <TR><TD COLSPAN=\"3\" BGCOLOR=\"#1e3550\"><FONT COLOR=\"white\"><B>{Html(table.Schema ?? "public")}.{Html(table.Name)}</B></FONT></TD></TR>");
        foreach (var column in columns)
        {
            var markers = new List<string>();
            if (primaryColumns.Contains(column)) markers.Add("PK");
            if (foreignColumns.Contains(column)) markers.Add("FK");
            if (singleUniqueColumns.Contains(column.Name)) markers.Add("UQ");
            var type = column.StoreType.Replace("timestamp with time zone", "timestamptz", StringComparison.Ordinal)
                .Replace("character varying", "varchar", StringComparison.Ordinal);
            var background = markers.Count > 0 ? "#edf2f7" : "#ffffff";
            var markerText = markers.Count == 0 ? "&#160;" : Html(string.Join(", ", markers));
            // Dlouhé názvy mají rezervu pro rozdílné metriky písma v Graphvizu a Typstu.
            var columnLabel = Html(column.Name) + (useGameLayout ? "&#160;&#160;" : "");
            dot.AppendLine($"    <TR><TD PORT=\"{Port(table, column)}\" BGCOLOR=\"{background}\"><FONT POINT-SIZE=\"9\">{markerText}</FONT></TD><TD ALIGN=\"LEFT\" BGCOLOR=\"{background}\">{columnLabel}</TD><TD PORT=\"{Port(table, column)}r\" ALIGN=\"LEFT\" BGCOLOR=\"{background}\"><FONT COLOR=\"#475569\">{Html(type)}{(column.IsNullable ? " ?" : "")}</FONT></TD></TR>");
        }
        foreach (var group in uniqueGroups.Where(columns => columns.Length > 1))
        {
            dot.AppendLine($"    <TR><TD COLSPAN=\"3\" ALIGN=\"LEFT\" BGCOLOR=\"#f8fafc\">UQ ({Html(string.Join(", ", group))})</TD></TR>");
        }
        dot.AppendLine("  </TABLE>>];");
    }

    var nodes = MeasureNodes(dot.ToString() + "}", args[1]);
    var positions = name switch
    {
        "backend" when useRadialLayout => ArrangeBackend(nodes, publicTables),
        "game" when useGameLayout => ArrangeGame(nodes, publicTables),
        _ => ArrangeColumns(nodes)
    };

    var relationshipCount = 0;
    foreach (var table in tables)
    {
        var tableId = ids[table];
        foreach (var key in table.ForeignKeyConstraints.OrderBy(key => key.Name, StringComparer.Ordinal))
        {
            if (!ids.TryGetValue(key.PrincipalTable, out var principalId)) continue;
            relationshipCount++;
            // Složený FK zůstává jednou vazbou; všechny sloupce jsou v tooltipu a JSON.
            var tooltip = $"{key.Name}: ({string.Join(", ", key.Columns.Select(c => c.Name))}) → {key.PrincipalTable.Name} ({string.Join(", ", key.PrincipalColumns.Select(c => c.Name))}); ON DELETE {key.OnDeleteAction}";
            var from = Port(table, key.Columns[0]);
            var to = Port(key.PrincipalTable, key.PrincipalColumns[0]);
            var fromSide = useFacingPorts && positions[tableId].X < positions[principalId].X ? "r:e" : ":w";
            var toSide = useFacingPorts && positions[principalId].X < positions[tableId].X ? "r:e" : ":w";
            dot.AppendLine($"  {tableId}:{from}{fromSide} -> {principalId}:{to}{toSide} [tooltip={Quote(tooltip)}];");
        }
    }

    dot.AppendLine("\n  // Rozměry a pozice v bodech; vykreslit pomocí neato -n2.");
    foreach (var (id, position) in positions)
    {
        dot.AppendLine(FormattableString.Invariant($"  {id} [pos=\"{position.X:F2},{position.Y:F2}!\"];"));
    }
    dot.AppendLine("}");
    var dotPath = Path.Combine(outputDirectory, $"{name}-schema.dot");
    File.WriteAllText(dotPath, dot.ToString().Replace("\r\n", "\n"), new UTF8Encoding(false));
    Console.WriteLine($"{name}: {tables.Length} tabulek, {tables.Sum(table => table.Columns.Count())} sloupců, {relationshipCount} cizích klíčů.");
}

static string Html(string value) => WebUtility.HtmlEncode(value);
static string Quote(string value) => JsonSerializer.Serialize(value, new JsonSerializerOptions
{
    Encoder = System.Text.Encodings.Web.JavaScriptEncoder.UnsafeRelaxedJsonEscaping
});
static string Port(ITable table, IColumn column) => "c" + Array.IndexOf(
    table.Columns.OrderBy(item => item.Name, StringComparer.Ordinal).ToArray(), column);

// Rozmístění vychází ze skutečných rozměrů tabulek naměřených Graphvizem.
static DiagramNode[] MeasureNodes(string source, string dotExecutable)
{
    var start = new ProcessStartInfo(dotExecutable)
    {
        RedirectStandardInput = true,
        RedirectStandardOutput = true,
        RedirectStandardError = true,
        UseShellExecute = false,
        CreateNoWindow = true,
        StandardInputEncoding = new UTF8Encoding(false),
        StandardOutputEncoding = Encoding.UTF8
    };
    start.ArgumentList.Add("-Tjson");
    using var process = Process.Start(start) ?? throw new InvalidOperationException("Graphviz nelze spustit.");
    var outputTask = process.StandardOutput.ReadToEndAsync();
    var errorTask = process.StandardError.ReadToEndAsync();
    process.StandardInput.Write(source);
    process.StandardInput.Close();
    process.WaitForExit();
    if (process.ExitCode != 0) throw new InvalidOperationException(errorTask.GetAwaiter().GetResult());
    using var measured = JsonDocument.Parse(outputTask.GetAwaiter().GetResult());
    return measured.RootElement.GetProperty("objects").EnumerateArray()
        .Select(node => new DiagramNode(node.GetProperty("name").GetString()!,
            double.Parse(node.GetProperty("width").GetString()!, CultureInfo.InvariantCulture) * 72,
            double.Parse(node.GetProperty("height").GetString()!, CultureInfo.InvariantCulture) * 72))
        .ToArray();
}

static Dictionary<string, (double X, double Y)> ArrangeColumns(DiagramNode[] nodes)
{
    var tables = nodes.Where(node => node.Id != "legend").OrderByDescending(node => node.Height)
        .ThenBy(node => node.Id, StringComparer.Ordinal).ToArray();
    var columnCount = Math.Min(5, tables.Length);
    var columns = Enumerable.Range(0, columnCount)
        .Select(_ => new List<DiagramNode>()).ToArray();
    var heights = new double[columnCount];
    const double gap = 36;
    foreach (var node in tables)
    {
        var index = Array.IndexOf(heights, heights.Min());
        columns[index].Add(node);
        heights[index] += node.Height + gap;
    }
    var widths = columns.Select(column => column.Max(node => node.Width)).ToArray();
    var totalWidth = widths.Sum() + gap * 2 * (columnCount - 1);
    var totalHeight = heights.Max() - gap;
    var positions = new Dictionary<string, (double X, double Y)>();
    var x = 0d;
    for (var index = 0; index < columnCount; index++)
    {
        var y = totalHeight;
        foreach (var node in columns[index])
        {
            positions.Add(node.Id, (x + widths[index] / 2, y - node.Height / 2));
            y -= node.Height + gap;
        }
        x += widths[index] + gap * 2;
    }
    var legend = nodes.Single(node => node.Id == "legend");
    positions.Add(legend.Id, (totalWidth / 2, -gap - legend.Height / 2));
    return positions;
}

static Dictionary<string, (double X, double Y)> ArrangeBackend(
    DiagramNode[] nodes, Dictionary<string, string> tableNames)
{
    // Přímé vazby tvoří dva vějíře. Vnější sloupce dávají prostor větvím modulů a rolí.
    const int hubColumn = 2;
    string[][] order =
    [
        ["DataProtectionKeys", "LearningModule", "UserDeletions"],
        ["SimulatorResults", "PgnScores", "LearningModuleProgress", "EntryTests", "UserEvents"],
        ["AspNetUsers"],
        ["RefreshTokens", "AspNetUserTokens", "AspNetRoleClaims", "AspNetUserRoles", "AspNetUserClaims", "AspNetUserLogins"],
        ["AspNetRoles"]
    ];
    var known = nodes.Where(node => tableNames.ContainsKey(node.Id))
        .ToDictionary(node => tableNames[node.Id], StringComparer.Ordinal);
    var columns = order.Select(column => column.Where(known.ContainsKey)
        .Select(table => known[table]).ToList()).ToArray();
    var placed = columns.SelectMany(column => column).ToHashSet();
    var legend = nodes.Single(node => node.Id == "legend");
    columns[^1].AddRange(nodes.Where(node => node != legend && !placed.Contains(node)));

    const double rowGap = 17;
    const double spokeGap = 98;
    const double branchGap = 57;
    var positions = new Dictionary<string, (double X, double Y)>();
    var x = 0d;
    var bottom = 0d;
    for (var index = 0; index < columns.Length; index++)
    {
        var column = columns[index];
        if (column.Count == 0) continue;
        var width = column.Max(node => node.Width);
        var height = column.Sum(node => node.Height) + rowGap * (column.Count - 1);
        var y = height / 2;
        bottom = Math.Min(bottom, -y);
        foreach (var node in column)
        {
            var center = index < hubColumn ? x + width - node.Width / 2 : x + node.Width / 2;
            positions.Add(node.Id, (center, y - node.Height / 2));
            y -= node.Height + rowGap;
        }
        x += width + (index == hubColumn - 1 || index == hubColumn ? spokeGap : branchGap);
    }

    var hub = known["AspNetUsers"];
    var legendFits = -hub.Height / 2 - bottom >= legend.Height + 4 * rowGap
        && hub.Width + 2 * spokeGap >= legend.Width + 2 * rowGap;
    var legendY = legendFits ? bottom + legend.Height / 2 : bottom - rowGap - legend.Height / 2;
    positions.Add(legend.Id, (positions[hub.Id].X, legendY));
    return positions;
}

static Dictionary<string, (double X, double Y)> ArrangeGame(
    DiagramNode[] nodes, Dictionary<string, string> tableNames)
{
    // Otázky a odpovědi jsou vlevo, rozehraná hra a uzly uprostřed.
    // Horní větev patří událostem a dolní přechodům, obě vedou k definici scénáře.
    (string Table, double Y)[][] columns =
    [
        [("knowledge_questions", -115), ("tags", 80)],
        [("knowledge_question_options", -260)],
        [("game_triggered_events", 215), ("game_answers", -105)],
        [("game_instances", 115)],
        [("game_nodes", -110)],
        [("game_events", 180), ("game_transitions", -255)],
        [("game_definitions", -65)]
    ];
    var known = nodes.Where(node => tableNames.ContainsKey(node.Id))
        .ToDictionary(node => tableNames[node.Id], StringComparer.Ordinal);
    var positions = new Dictionary<string, (double X, double Y)>();
    const double columnGap = 42;
    var verticalScale = Math.Max(1, known.Values.Max(node => node.Height) / 162);
    var left = 0d;
    foreach (var column in columns)
    {
        var present = column.Where(item => known.ContainsKey(item.Table)).ToArray();
        if (present.Length == 0) continue;
        var width = present.Max(item => known[item.Table].Width);
        foreach (var (table, y) in present)
        {
            positions.Add(known[table].Id, (left + width / 2, y * verticalScale));
        }
        left += width + columnGap;
    }

    var legend = nodes.Single(node => node.Id == "legend");
    var top = nodes.Where(node => positions.ContainsKey(node.Id))
        .Max(node => positions[node.Id].Y + node.Height / 2);
    var nextY = top;
    foreach (var node in nodes.Where(node => node != legend && !positions.ContainsKey(node.Id)))
    {
        positions.Add(node.Id, (left + node.Width / 2, nextY - node.Height / 2));
        nextY -= node.Height + columnGap;
    }
    positions.Add(legend.Id, (legend.Width / 2, top - legend.Height / 2));
    return positions;
}

sealed record DiagramNode(string Id, double Width, double Height);
