#Requires -Modules Microsoft.Graph.Applications, Microsoft.Graph.Authentication
<#
.SYNOPSIS
    Lists certificate expiry dates for all SecuDomo OneDrive Backup customer
    app registrations, warning on anything expiring soon. See specification §11.

.DESCRIPTION
    Finds every app registration whose display name starts with
    `SD-GW-Backup-`, lists its certificate(s) and expiry date(s), and flags
    any certificate expiring within -WarningDays (default 60) days.

    This is meant to be run on a schedule (e.g. a weekly scheduled task) so
    SecuDomo notices an expiring certificate before it causes backup failures
    for a customer. It only reports; renewing a certificate is done by
    rerunning the relevant parts of provision-customer.ps1 and updating the
    Home Assistant config entry via its reauth flow.

.NOTES
    Requires an account with permission to read app registrations.
#>
[CmdletBinding()]
param(
    [int]$WarningDays = 60
)

$ErrorActionPreference = "Stop"

Connect-MgGraph -Scopes "Application.Read.All" -NoWelcome

$apps = Get-MgApplication -Filter "startswith(displayName, 'SD-GW-Backup-')" -All

if (-not $apps) {
    Write-Host "No SecuDomo OneDrive Backup app registrations found."
    return
}

$now = Get-Date
$report = foreach ($app in $apps) {
    $certs = $app.KeyCredentials | Where-Object { $_.Type -eq "AsymmetricX509Cert" }
    if (-not $certs) {
        [PSCustomObject]@{
            App         = $app.DisplayName
            Certificate = "(none - client secret auth?)"
            ExpiresOn   = $null
            DaysLeft    = $null
            Warning     = $true
        }
        continue
    }
    foreach ($cert in $certs) {
        $daysLeft = ($cert.EndDateTime - $now).Days
        [PSCustomObject]@{
            App         = $app.DisplayName
            Certificate = $cert.DisplayName
            ExpiresOn   = $cert.EndDateTime
            DaysLeft    = $daysLeft
            Warning     = $daysLeft -le $WarningDays
        }
    }
}

$report | Sort-Object DaysLeft | Format-Table -AutoSize

$warnings = $report | Where-Object { $_.Warning }
if ($warnings) {
    Write-Warning "$($warnings.Count) certificate(s) expiring within $WarningDays days or missing entirely:"
    $warnings | ForEach-Object { Write-Warning "  $($_.App): $($_.Certificate) - $($_.ExpiresOn) ($($_.DaysLeft) days)" }
    exit 1
}
