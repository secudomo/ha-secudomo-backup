#Requires -Modules Microsoft.Graph.Applications, Microsoft.Graph.Files, Microsoft.Graph.Authentication
<#
.SYNOPSIS
    Removes a SecuDomo OneDrive Backup customer's app registration and,
    optionally, archives their backup folder. See specification §11.

.DESCRIPTION
    1. Finds the app registration named
       `SD-GW-Backup-K{CustomerNumber}-{CustomerName}` and deletes it (this
       also revokes its folder-level `write` grant, since that grant is tied
       to the app's service principal).
    2. If -ArchiveParentFolderId is given, moves the customer's backup folder
       there instead of leaving it in place or deleting it.

.NOTES
    Deleting an app registration is recoverable from the Entra ID "Deleted
    applications" list for 30 days, but treat it as effectively permanent for
    planning purposes. Run interactively by a SecuDomo admin.
#>
[CmdletBinding(SupportsShouldProcess)]
param(
    [Parameter(Mandatory)]
    [string]$CustomerNumber,

    [Parameter(Mandatory)]
    [string]$CustomerName,

    [string]$DriveId,

    [string]$FolderId,

    [string]$ArchiveParentFolderId
)

$ErrorActionPreference = "Stop"

$appDisplayName = "SD-GW-Backup-K$CustomerNumber-$CustomerName"

Connect-MgGraph -Scopes "Application.ReadWrite.All", "Files.ReadWrite.All" -NoWelcome

$app = Get-MgApplication -Filter "displayName eq '$appDisplayName'"
if (-not $app) {
    Write-Warning "No app registration found named '$appDisplayName'. Nothing to remove."
}
else {
    if ($PSCmdlet.ShouldProcess($appDisplayName, "Delete app registration")) {
        Remove-MgApplication -ApplicationId $app.Id
        Write-Host "Deleted app registration '$appDisplayName' (AppId=$($app.AppId))."
    }
}

if ($ArchiveParentFolderId) {
    if (-not ($DriveId -and $FolderId)) {
        throw "-DriveId and -FolderId are required when -ArchiveParentFolderId is given."
    }
    if ($PSCmdlet.ShouldProcess("drive $DriveId item $FolderId", "Move to archive folder $ArchiveParentFolderId")) {
        Invoke-MgGraphRequest -Method PATCH -Uri "https://graph.microsoft.com/v1.0/drives/$DriveId/items/$FolderId" -Body (@{
            parentReference = @{ id = $ArchiveParentFolderId }
        } | ConvertTo-Json) -ContentType "application/json" | Out-Null
        Write-Host "Moved backup folder to archive parent $ArchiveParentFolderId."
    }
}
else {
    Write-Host "No -ArchiveParentFolderId given; the backup folder (if any) was left in place."
}
