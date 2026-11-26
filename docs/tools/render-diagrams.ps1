param(
    [string]$Dot = 'dot'
)

$ErrorActionPreference = 'Stop'
$diagramDirectory = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot '../assets/diagrams'))
$dotExecutable = (Get-Command $Dot -ErrorAction Stop).Source

foreach ($source in Get-ChildItem -LiteralPath $diagramDirectory -Filter '*.dot' -File) {
    $destination = [IO.Path]::ChangeExtension($source.FullName, '.png')
    $layoutArguments = @(switch -Wildcard ($source.BaseName) {
        '*-schema' { '-Kneato', '-n2', '-Gsplines=true' }
        'game-flow' { '-Kneato', '-n2' }
        default { '-Kdot' }
    })
    & $dotExecutable @layoutArguments '-Tpng' '-Gdpi=150' $source.FullName '-o' $destination
    if ($LASTEXITCODE -ne 0) { throw "Vykreslení $($source.Name) do PNG selhalo." }
    Write-Output $destination
}
