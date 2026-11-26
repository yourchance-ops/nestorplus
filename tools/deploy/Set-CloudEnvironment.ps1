#Requires -Version 7.2
param(
    [string] $ConfigPath,
    [switch] $Login
)

. "$PSScriptRoot/Common.ps1"
$deployment = Use-DeployProfile $ConfigPath

if ($Login) {
    New-Item -ItemType Directory -Force -Path $env:CLOUDSDK_CONFIG | Out-Null
    Invoke-DeployCommand gcloud @('auth', 'login', $deployment.Account, '--force', '--update-adc', "--project=$($deployment.ProjectId)")
    if (-not (Test-Path -LiteralPath $env:GOOGLE_APPLICATION_CREDENTIALS -PathType Leaf)) {
        throw "gcloud did not create a credentials file at $env:GOOGLE_APPLICATION_CREDENTIALS."
    }
    Invoke-DeployCommand gcloud @('auth', 'configure-docker', $deployment.RegistryHost)
}

Write-Host "Google Cloud project $($deployment.ProjectId), account $($deployment.Account)"
Write-Host "Terraform backend gs://$($deployment.StateBucket)/$($deployment.StatePrefix)"
