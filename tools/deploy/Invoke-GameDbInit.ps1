#Requires -Version 7.2
param(
    [string] $ConfigPath,
    [Parameter(Mandatory)] [string] $Image,
    [Parameter(Mandatory)] [ValidatePattern('^[1-9][0-9]*$')] [string] $PasswordVersion,
    [string] $PasswordSecret,
    [string] $DatabaseUser = 'yc_app',
    [string] $DatabaseName = 'yourchance_game'
)

. "$PSScriptRoot/Common.ps1"
$deployment = Use-DeployProfile $ConfigPath
$outputs = Get-DeployTerraformOutputs $deployment
$databaseHost = $outputs.postgres_private_ip.value
$serviceAccount = $outputs.cloud_run_service_accounts.value.game
if (-not $databaseHost -or -not $serviceAccount) {
    throw 'Apply the Terraform database and game service account before running the initialization job.'
}

if (-not $PasswordSecret) {
    $PasswordSecret = $outputs.game_db_init_password_secret.value ?? 'game-db-password'
}

$databaseEnvironment = "DB_HOST=$databaseHost,DB_PORT=5432,DB_NAME=$DatabaseName,DB_USER=$DatabaseUser,PGSSLMODE=require"
Invoke-DeployCommand gcloud @(
    'run', 'jobs', 'deploy', 'nestor-game-init', "--project=$($deployment.ProjectId)", "--region=$($deployment.Region)",
    "--image=$Image", "--service-account=$serviceAccount", '--network=nestor-app', '--subnet=nestor-app',
    '--vpc-egress=private-ranges-only', '--tasks=1', '--max-retries=0', '--task-timeout=10m',
    "--set-env-vars=$databaseEnvironment", "--set-secrets=DB_PASSWORD=${PasswordSecret}:$PasswordVersion", '--execute-now', '--wait'
)
