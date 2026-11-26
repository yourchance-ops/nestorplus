param(
    [string]$Dot = 'dot'
)

$ErrorActionPreference = 'Stop'
$projectRoot = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot '../..'))
$outputDirectory = Join-Path $projectRoot 'docs/assets/diagrams'
$exportProject = Join-Path $PSScriptRoot 'SchemaExport/SchemaExport.csproj'

Get-Command dotnet -ErrorAction Stop | Out-Null
$dotExecutable = (Get-Command $Dot -ErrorAction Stop).Source

# Oddělené procesy zachovávají verze EF Core a poskytovatelů každé aplikace.
foreach ($target in @('Backend', 'Game')) {
    $apiProjectPath = if ($target -eq 'Backend') {
        Join-Path $projectRoot 'nestor_backend/Nestor.csproj'
    } else {
        Join-Path $projectRoot 'nestor_game/Yourchance.Game.API/Yourchance.Game.API.csproj'
    }
    [xml]$apiProject = Get-Content -LiteralPath $apiProjectPath -Raw
    $efCoreVersion = ($apiProject.Project.ItemGroup.PackageReference |
        Where-Object Include -eq 'Microsoft.EntityFrameworkCore.Design').Version
    if (-not $efCoreVersion) { throw "V projektu $apiProjectPath nebyla nalezena verze EF Core." }
    & dotnet run --project $exportProject --configuration Release "--property:SchemaTarget=$target" "--property:EfCoreVersion=$efCoreVersion" -- $outputDirectory $dotExecutable
    if ($LASTEXITCODE -ne 0) { throw "Export relačního modelu $target selhal." }
}

foreach ($name in @('backend', 'game')) {
    $source = Join-Path $outputDirectory "$name-schema.dot"
    foreach ($format in @('svg', 'png')) {
        $destination = Join-Path $outputDirectory "$name-schema.$format"
        # SVG používá body (72 dpi); některé verze Graphviz při jiném dpi
        # násobí transformaci bez odpovídající změny viewBox a obraz oříznou.
        $dpi = if ($format -eq 'svg') { 72 } else { 150 }
        & $dotExecutable '-Kneato' '-n2' '-Gsplines=true' "-T$format" "-Gdpi=$dpi" $source '-o' $destination
        if ($LASTEXITCODE -ne 0) { throw "Vykreslení $name ($format) selhalo." }
    }
}

Write-Output 'Schémata byla vytvořena v docs/assets/diagrams (DOT, JSON, SVG, PNG).'
