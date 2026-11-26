#Requires -Version 7.2
param(
    [string] $ConfigPath,
    [ValidateNotNullOrEmpty()] [string] $Tag
)

. "$PSScriptRoot/Common.ps1"
$deployment = Use-DeployProfile $ConfigPath
$source = Join-Path $repositoryRoot 'nestor_backend'
Assert-CleanSource $source

if (-not $Tag) {
    $commit = Invoke-DeployCommand git @('-C', $source, 'rev-parse', '--short=12', 'HEAD')
    $Tag = New-PublishImageTag $commit
}

$image = "$($deployment.ImageRepository)/backend:$Tag"
Invoke-DeployCommand docker @('buildx', 'build', '--platform=linux/amd64', '--push', '--tag', $image, $source)
Write-PublishedImage $deployment 'backend' $Tag
