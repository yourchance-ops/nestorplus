#Requires -Version 7.2
param(
    [string] $ConfigPath,
    [Parameter(Mandatory)] [ValidateSet('Init', 'Plan', 'Apply')] [string] $Action,
    [string[]] $Target
)

. "$PSScriptRoot/Common.ps1"
$deployment = Use-DeployProfile $ConfigPath
$planFile = Join-Path $env:TF_DATA_DIR 'release.tfplan'

if ($Target -and $Action -ne 'Plan') {
    throw 'Use -Target with Plan. Apply uses the targets recorded in the saved plan.'
}

Write-Host "Terraform $Action for $($deployment.ProjectId) at gs://$($deployment.StateBucket)/$($deployment.StatePrefix)"

if ($Action -eq 'Plan' -and (Test-Path -LiteralPath $planFile)) {
    Remove-Item -LiteralPath $planFile
}
if ($Action -eq 'Apply' -and -not (Test-Path -LiteralPath $planFile -PathType Leaf)) {
    throw "Create and review a plan for $($deployment.ProjectId) first."
}
Initialize-DeployTerraform $deployment

switch ($Action) {
    'Plan' {
        $planArguments = @(
            "-chdir=$terraformDirectory", 'plan', '-input=false',
            "-var-file=$($deployment.TfVarsFile)", "-var=project_id=$($deployment.ProjectId)",
            "-var=artifact_repository=$($deployment.ArtifactRepository)",
            "-var=artifact_registry_location=$($deployment.Region)", "-out=$planFile"
        )
        foreach ($address in $Target) {
            $planArguments += "-target=$address"
        }
        Invoke-DeployCommand terraform $planArguments
        Write-Host "Saved plan: $planFile"
    }
    'Apply' {
        Invoke-DeployCommand terraform @("-chdir=$terraformDirectory", 'apply', '-input=false', $planFile)
        Remove-Item -LiteralPath $planFile
    }
}
