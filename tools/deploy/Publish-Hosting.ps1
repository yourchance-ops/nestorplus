#Requires -Version 7.2
param([string] $ConfigPath)

. "$PSScriptRoot/Common.ps1"
$deployment = Use-DeployProfile $ConfigPath
$outputs = Get-DeployTerraformOutputs $deployment
$urls = $outputs.public_service_urls.value ?? $outputs.cloud_run_urls.value
$site = $outputs.firebase_site_id.value
$videoBaseUrl = $outputs.public_video_base_url.value
$expertQuestionSiteKey = $outputs.expert_question_recaptcha_site_key.value
if (-not ($site -and $videoBaseUrl -and $urls.backend -and $urls.game -and $urls.forum)) {
    throw 'Apply Terraform for the Hosting site, all three services, and the public video bucket before publishing.'
}

$buildEnvironment = @{
    VITE_API_ENDPOINT                      = $urls.backend.TrimEnd('/') + '/'
    VITE_GAME_URL                          = $urls.game
    VITE_FORUM_URL                         = $urls.forum
    VITE_VIDEO_BASE_URL                    = $videoBaseUrl
    VITE_EXPERT_QUESTION_RECAPTCHA_SITE_KEY = $expertQuestionSiteKey
}
$previousEnvironment = @{}
Push-Location (Join-Path $repositoryRoot 'nestor_frontend')
try {
    foreach ($entry in $buildEnvironment.GetEnumerator()) {
        $previousEnvironment[$entry.Key] = [Environment]::GetEnvironmentVariable($entry.Key)
        [Environment]::SetEnvironmentVariable($entry.Key, $entry.Value)
    }

    Invoke-DeployCommand npm.cmd @('ci')
    Invoke-DeployCommand npm.cmd @('run', 'build')
    $firebaseOptions = @("--project=$($deployment.ProjectId)", "--account=$($deployment.Account)")
    Invoke-DeployCommand firebase.cmd (@('target:apply', 'hosting', 'main', $site) + $firebaseOptions)
    Invoke-DeployCommand firebase.cmd (@('deploy', '--only', 'hosting:main') + $firebaseOptions)
}
finally {
    foreach ($entry in $previousEnvironment.GetEnumerator()) {
        [Environment]::SetEnvironmentVariable($entry.Key, $entry.Value)
    }
    Pop-Location
}
