$ErrorActionPreference = 'Stop'
$repositoryRoot = (Resolve-Path -LiteralPath (Join-Path $PSScriptRoot '../..')).Path
$terraformDirectory = Join-Path $repositoryRoot 'terraform'

function Use-DeployProfile {
    param([string] $ConfigPath)

    if ([string]::IsNullOrWhiteSpace($ConfigPath)) {
        $ConfigPath = Join-Path $PSScriptRoot 'nestor.local.psd1'
        if (-not (Test-Path -LiteralPath $ConfigPath -PathType Leaf)) {
            throw 'Copy tools/deploy/profile.example.psd1 to tools/deploy/nestor.local.psd1 or supply -ConfigPath.'
        }
    }
    $configFile = (Resolve-Path -LiteralPath $ConfigPath).Path
    $deployment = Import-PowerShellDataFile -LiteralPath $configFile
    foreach ($key in 'ProjectId', 'Account', 'Region', 'ArtifactRepository', 'StateBucket', 'StatePrefix', 'TfVarsFile') {
        if ([string]::IsNullOrWhiteSpace($deployment[$key])) {
            throw "Set $key in $configFile."
        }
    }
    if ($deployment.ProjectId -notmatch '^[a-z][a-z0-9-]+$') {
        throw "Invalid Google Cloud project ID: $($deployment.ProjectId)"
    }

    $deployment.TfVarsFile = [IO.Path]::GetFullPath($deployment.TfVarsFile, (Split-Path -Parent $configFile))
    $deployment.RegistryHost = "$($deployment.Region)-docker.pkg.dev"
    $deployment.ImageRepository = "$($deployment.RegistryHost)/$($deployment.ProjectId)/$($deployment.ArtifactRepository)"

    $profileDirectory = Join-Path $env:LOCALAPPDATA "gcp/$($deployment.ProjectId)"
    $env:CLOUDSDK_CONFIG = Join-Path $profileDirectory 'gcloud'
    $env:CLOUDSDK_ACTIVE_CONFIG_NAME = $null
    $env:CLOUDSDK_CORE_ACCOUNT = $deployment.Account
    $env:CLOUDSDK_CORE_PROJECT = $deployment.ProjectId
    $env:GOOGLE_APPLICATION_CREDENTIALS = Join-Path $env:CLOUDSDK_CONFIG 'application_default_credentials.json'
    $env:TF_DATA_DIR = Join-Path $profileDirectory 'terraform'

    return $deployment
}

function Invoke-DeployCommand {
    param([string] $Command, [string[]] $Arguments)

    & $Command @Arguments
    if ($LASTEXITCODE -ne 0) {
        throw "$Command failed with exit code $LASTEXITCODE."
    }
}

function Initialize-DeployTerraform {
    param([hashtable] $Deployment)

    Invoke-DeployCommand terraform @(
        "-chdir=$terraformDirectory", 'init', '-input=false',
        "-backend-config=bucket=$($Deployment.StateBucket)",
        "-backend-config=prefix=$($Deployment.StatePrefix)"
    ) | Out-Host
}

function Get-DeployTerraformOutputs {
    param([hashtable] $Deployment)

    Initialize-DeployTerraform $Deployment
    $json = Invoke-DeployCommand terraform @("-chdir=$terraformDirectory", 'output', '-json')
    return ($json -join "`n") | ConvertFrom-Json -AsHashtable
}

function Assert-CleanSource {
    param([string] $SourceDirectory)

    $changes = Invoke-DeployCommand git @('-C', $SourceDirectory, 'status', '--porcelain', '--untracked-files=normal')
    if ($changes) {
        throw "Commit or stash the changes in $SourceDirectory before publishing its image."
    }
}

function New-PublishImageTag {
    param([string] $SourceId)

    $timestamp = [DateTime]::UtcNow.ToString("yyyyMMdd'T'HHmmssfff'Z'", [Globalization.CultureInfo]::InvariantCulture)
    return "$timestamp-$SourceId"
}

function Write-PublishedImage {
    param([hashtable] $Deployment, [string] $ImageName, [string] $ImageTag)

    $reference = "$($Deployment.ImageRepository)/${ImageName}:$ImageTag"
    $digest = Invoke-DeployCommand gcloud @(
        'artifacts', 'docker', 'images', 'describe', $reference,
        "--project=$($Deployment.ProjectId)", '--format=value(image_summary.digest)'
    )
    if ($digest -notmatch '^sha256:[a-f0-9]{64}$') {
        throw "Could not read the digest for $reference."
    }
    Write-Host "Published $reference"
    Write-Output "$($Deployment.ImageRepository)/${ImageName}@$digest"
}
