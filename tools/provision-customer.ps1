#Requires -Modules Microsoft.Graph.Applications, Microsoft.Graph.Files, Microsoft.Graph.Authentication
<#
.SYNOPSIS
    Provisions a new SecuDomo OneDrive Backup customer end-to-end: app registration,
    least-privilege Graph permission, certificate, backup folder, and folder-level
    `write` grant. See specification §11.

.DESCRIPTION
    1. Creates an Entra ID app registration named
       `SD-GW-Backup-K{CustomerNumber}-{CustomerName}` (single tenant).
    2. Adds the `Files.SelectedOperations.Selected` application permission and
       grants admin consent.
    3. Generates a self-signed certificate, uploads its public key to the app,
       and writes the certificate + private key as PEM to a file.
    4. Creates the customer's backup folder under -ParentFolderId.
    5. Grants the app the `write` role on that folder (not on the whole drive).
    6. Prints all values needed for the Home Assistant config flow, and a
       base64-JSON "provisioning code" that prefills that form.

.NOTES
    Requires an account with permissions to create app registrations, grant
    admin consent, and manage permissions on the target SharePoint/OneDrive
    drive. Run interactively by a SecuDomo admin; not intended for unattended
    execution.
#>
[CmdletBinding()]
param(
    [Parameter(Mandatory)]
    [string]$CustomerNumber,

    [Parameter(Mandatory)]
    [string]$CustomerName,

    [Parameter(Mandatory)]
    [string]$DriveId,

    [Parameter(Mandatory)]
    [string]$ParentFolderId,

    [int]$CertValidityMonths = 24,

    [string]$OutputDirectory = "."
)

$ErrorActionPreference = "Stop"

$appDisplayName = "SD-GW-Backup-K$CustomerNumber-$CustomerName"
$folderName = "K$CustomerNumber-$CustomerName"
$graphServicePrincipalAppId = "00000003-0000-0000-c000-000000000000"
$requiredPermissionValue = "Files.SelectedOperations.Selected"

Connect-MgGraph -Scopes "Application.ReadWrite.All", "Files.ReadWrite.All" -NoWelcome

Write-Host "Looking up the '$requiredPermissionValue' application permission on the Graph service principal..."
$graphSp = Get-MgServicePrincipal -Filter "appId eq '$graphServicePrincipalAppId'"
$permissionRole = $graphSp.AppRoles | Where-Object { $_.Value -eq $requiredPermissionValue }
if (-not $permissionRole) {
    throw "App role '$requiredPermissionValue' was not found on the Microsoft Graph service principal in this tenant. " +
        "This permission may not be available/enabled for this tenant yet - verify in the Entra admin center " +
        "under App registrations > API permissions > Microsoft Graph > Application permissions before retrying. " +
        "See docs/graph-permissions.md."
}
$filesSelectedOperationsSelectedRoleId = $permissionRole.Id

Write-Host "Creating app registration '$appDisplayName'..."
$app = New-MgApplication -DisplayName $appDisplayName -SignInAudience "AzureADMyOrg" -Notes `
    "SecuDomo OneDrive Backup customer app. CustomerNumber=$CustomerNumber; FolderName=$folderName; Created=$(Get-Date -Format o)"
$sp = New-MgServicePrincipal -AppId $app.AppId

Write-Host "Granting Files.SelectedOperations.Selected (application) permission..."
Update-MgApplication -ApplicationId $app.Id -RequiredResourceAccess @(
    @{
        ResourceAppId  = $graphServicePrincipalAppId
        ResourceAccess = @(
            @{ Id = $filesSelectedOperationsSelectedRoleId; Type = "Role" }
        )
    }
)
New-MgServicePrincipalAppRoleAssignment -ServicePrincipalId $sp.Id -PrincipalId $sp.Id `
    -ResourceId $graphSp.Id -AppRoleId $filesSelectedOperationsSelectedRoleId | Out-Null

Write-Host "Generating self-signed certificate (valid $CertValidityMonths months)..."
$cert = New-SelfSignedCertificate -Subject "CN=$appDisplayName" -CertStoreLocation "Cert:\CurrentUser\My" `
    -NotAfter (Get-Date).AddMonths($CertValidityMonths) -KeyExportPolicy Exportable -KeySpec Signature
$certBytes = $cert.GetRawCertData()
New-MgApplicationKey -ApplicationId $app.Id -KeyCredential @{
    Type  = "AsymmetricX509Cert"
    Usage = "Verify"
    Key   = $certBytes
} | Out-Null

$pemPath = Join-Path $OutputDirectory "$appDisplayName.pem"
$certPem = "-----BEGIN CERTIFICATE-----`n" + [Convert]::ToBase64String($certBytes, "InsertLineBreaks") + "`n-----END CERTIFICATE-----"
$keyBytes = $cert.PrivateKey.ExportPkcs8PrivateKey()
$keyPem = "-----BEGIN PRIVATE KEY-----`n" + [Convert]::ToBase64String($keyBytes, "InsertLineBreaks") + "`n-----END PRIVATE KEY-----"
Set-Content -Path $pemPath -Value ($certPem + "`n" + $keyPem) -NoNewline
# Restrict to the current user only; this file contains the private key.
icacls $pemPath /inheritance:r /grant:r "$($env:USERNAME):(R)" | Out-Null
Write-Host "Certificate + private key written to $pemPath (restricted permissions)."

Write-Host "Creating backup folder '$folderName'..."
$folder = New-MgDriveItem -DriveId $DriveId -DriveItemId $ParentFolderId -BodyParameter @{
    Name   = $folderName
    Folder = @{}
    "@microsoft.graph.conflictBehavior" = "fail"
}

Write-Host "Granting 'write' role on the folder to the app..."
Invoke-MgGraphRequest -Method POST -Uri "https://graph.microsoft.com/v1.0/drives/$DriveId/items/$($folder.Id)/permissions" -Body (@{
    roles             = @("write")
    grantedToIdentitiesV2 = @(
        @{ application = @{ id = $app.AppId; displayName = $appDisplayName } }
    )
} | ConvertTo-Json -Depth 5) -ContentType "application/json" | Out-Null

$provisioningPayload = @{
    name              = "$CustomerNumber $CustomerName"
    tenant_id         = (Get-MgContext).TenantId
    client_id         = $app.AppId
    auth_type         = "certificate"
    certificate_pem   = (Get-Content $pemPath -Raw)
    drive_id          = $DriveId
    folder_id         = $folder.Id
} | ConvertTo-Json -Compress
$provisioningCode = [Convert]::ToBase64String([System.Text.Encoding]::UTF8.GetBytes($provisioningPayload))

Write-Host ""
Write-Host "=== Config flow values ==="
Write-Host "Name:            $CustomerNumber $CustomerName"
Write-Host "Tenant ID:       $((Get-MgContext).TenantId)"
Write-Host "Client ID:       $($app.AppId)"
Write-Host "Auth type:       certificate"
Write-Host "Certificate PEM: $pemPath (do not print to console)"
Write-Host "Drive ID:        $DriveId"
Write-Host "Folder ID:       $($folder.Id)"
Write-Host ""
Write-Host "=== Provisioning code (paste into the config flow) ==="
Write-Host $provisioningCode
