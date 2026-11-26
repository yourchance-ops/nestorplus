#Requires -Version 7.2
param(
    [string] $ConfigPath,
    [Parameter(Mandatory)] [string] $SourceImage,
    [ValidateNotNullOrEmpty()] [string] $Tag
)

. "$PSScriptRoot/Common.ps1"
$deployment = Use-DeployProfile $ConfigPath
$platform, $imageId = (Invoke-DeployCommand docker @('image', 'inspect', '--format', '{{.Os}}/{{.Architecture}} {{.Id}}', $SourceImage)) -split ' ', 2
if ($platform -ne 'linux/amd64') {
    throw 'Supply a locally available phpBB image built for linux/amd64.'
}

if (-not $Tag) {
    $imageHash = $imageId -replace '^sha256:', ''
    $Tag = New-PublishImageTag ($imageHash.Substring(0, 12))
}

$image = "$($deployment.ImageRepository)/forum:$Tag"
Invoke-DeployCommand docker @('tag', $imageId, $image)
Invoke-DeployCommand docker @('push', $image)
Write-PublishedImage $deployment 'forum' $Tag
