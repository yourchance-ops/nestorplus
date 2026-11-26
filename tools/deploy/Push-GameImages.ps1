#Requires -Version 7.2
param(
    [string] $ConfigPath,
    [ValidateNotNullOrEmpty()] [string] $Tag
)

. "$PSScriptRoot/Common.ps1"
$deployment = Use-DeployProfile $ConfigPath
$source = Join-Path $repositoryRoot 'nestor_game'
Assert-CleanSource $source

if (-not $Tag) {
    $commit = Invoke-DeployCommand git @('-C', $source, 'rev-parse', '--short=12', 'HEAD')
    $Tag = New-PublishImageTag $commit
}

$runtimeImage = "$($deployment.ImageRepository)/game:$Tag"
$initImage = "$($deployment.ImageRepository)/game-db-init:$Tag"
Invoke-DeployCommand docker @('buildx', 'build', '--platform=linux/amd64', '--target', 'cloud-run', '--push', '--tag', $runtimeImage, $source)
Invoke-DeployCommand docker @('buildx', 'build', '--platform=linux/amd64', '--target', 'db-init', '--push', '--tag', $initImage, $source)
Write-PublishedImage $deployment 'game' $Tag
Write-PublishedImage $deployment 'game-db-init' $Tag
