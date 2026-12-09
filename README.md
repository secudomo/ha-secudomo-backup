# SecuDomo OneDrive Backup

Home Assistant custom integration that uploads daily Home Assistant backups to a
single, fixed OneDrive-for-Business/SharePoint folder per customer, using
app-only (Client Credentials) authentication and a least-privilege Microsoft
Graph permission (`Files.SelectedOperations.Selected`) scoped to that one
folder.

It is a fork of Home Assistant Core's built-in `onedrive_for_business`
integration, which is unsuitable for this use case because it relies on
delegated user OAuth and the `Files.ReadWrite.All` permission — granting
access to the entire connected OneDrive, not just one customer's backup
folder. With this integration, a compromised gateway can read or write at
most its own backup folder; see [`NOTICE`](NOTICE) for fork details and
[`docs/graph-permissions.md`](docs/graph-permissions.md) for the permission
model and its current verification status.

Full background and requirements are documented in [`spezifikation.md`](spezifikation.md).

## Status

- [x] Forked `onedrive_for_business`, renamed to `secudomo_onedrive_backup`.
- [x] App-only authentication (certificate or client secret) via MSAL,
      replacing the upstream delegated OAuth2 flow.
- [x] A dedicated, minimal Microsoft Graph client
      (`custom_components/secudomo_onedrive_backup/graph.py`), addressing
      everything by `drive_id` + item ID/path rather than search or drive
      listing.
- [x] Config flow: tenant/app/folder setup, credential + folder + write-test
      validation, reauth, reconfigure, and an optional provisioning code.
- [x] Backup agent adapted to app-only, single-folder access, with chunked
      upload, retry/backoff, and upload-session cleanup.
- [x] "Last successful backup" / "last upload status" sensors, diagnostics
      redaction, and a certificate-expiry repair issue.
- [x] Test suite (`pytest`) covering the config flow, backup agent, Graph
      client, diagnostics, and repairs — see [Testing](#testing) below.
- [x] CI: `ruff`, `mypy`, `pytest`, `hassfest`, HACS validation, tag/version
      check (`.github/workflows/ci.yml`).
- [x] Provisioning scripts (`tools/`).
- [x] Brand icons at `custom_components/secudomo_onedrive_backup/brand/`
      (`icon.png` 256×256, `icon@2x.png` 512×512) — this is the path HACS
      checks for a repository-local brand asset; a top-level `brand/` at the
      repo root is not recognized.
- [ ] **Graph permissions spike (specification §5) run against a real
      tenant.** This has *not* been done — see the big warning below.

### Not yet verified against a real Microsoft 365 tenant

Everything above was built and tested without access to a real Entra ID
tenant or OneDrive-for-Business subscription. The Graph client's HTTP
mechanics (retries, chunking, auth-header placement) are tested against a
local fake server, and the config flow / backup agent logic is tested with
the Graph client mocked out — but **no request in this codebase has ever
hit the real Microsoft Graph API**. Before using this with a real customer:

1. Run through [`docs/graph-permissions.md`](docs/graph-permissions.md)'s
   verification checklist against a test tenant and test folder, and update
   that document with the actual results.
2. Run `tools/provision-customer.ps1` end-to-end once and confirm the
   resulting config flow setup succeeds for real.
3. Do a real backup → restore cycle per [`docs/restore.md`](docs/restore.md).

## Installation

Requires Home Assistant 2026.12 or newer.

**Via HACS** (once this repository is public): in Home Assistant, go to
*Settings → Devices & services → HACS* (or the integrated Marketplace, see
specification §10.3), add this repository by URL, then install
"SecuDomo OneDrive Backup" and restart Home Assistant.

**Manually**: copy `custom_components/secudomo_onedrive_backup/` into your
Home Assistant `config/custom_components/` directory and restart.

## Setting up a customer

### 1. Provision the Entra ID app registration

Run `tools/provision-customer.ps1` (PowerShell 7, with the `Microsoft.Graph`
modules installed) as a SecuDomo admin with rights to create app
registrations, grant admin consent, and manage permissions on the target
SharePoint/OneDrive drive:

```powershell
./tools/provision-customer.ps1 `
    -CustomerNumber "1234" `
    -CustomerName "Musterfirma" `
    -DriveId "<drive id>" `
    -ParentFolderId "<parent folder id>"
```

This creates the app registration (`SD-GW-Backup-K1234-Musterfirma`), grants
it the `Files.SelectedOperations.Selected` application permission with
admin consent, generates a certificate, creates the customer's backup
folder, grants the app `write` on that folder only, and prints both the
individual config-flow values and a single base64 **provisioning code**.
Store the certificate's PEM file and the encryption key you'll set up in
step 3 in the SecuDomo password manager (specification §13.3, §13.5) — not
anywhere else.

### 2. Add the integration in Home Assistant

*Settings → Devices & services → Add integration → SecuDomo OneDrive
Backup.* Either paste the provisioning code, or fill in the tenant ID,
client ID, certificate (or client secret), drive ID, and folder ID
manually. Submitting the form acquires a token, checks the folder, and
writes + deletes a small test file to confirm write access, before the
entry is created (specification §6.2).

### 3. Configure Home Assistant's backup schedule

*Settings → System → Backups → … → Create backup → Automatic backups* (or
the equivalent schedule settings for your Home Assistant version):

- **Schedule**: daily.
- **Encryption**: on. Store the encryption key for this gateway in the
  SecuDomo password manager — without it, a backup can be downloaded from
  OneDrive but not restored (specification §8, §13.5).
- **Locations**: "SecuDomo OneDrive Backup (\<customer name\>)" **and**
  local storage, so a transient network issue doesn't leave the gateway
  without a local fallback.
- **Retention**: e.g. 7 copies. Home Assistant's own retention policy
  deletes old backups (and their metadata) from the folder; this
  integration does not implement separate retention logic.

### 4. Offboarding a customer

```powershell
./tools/offboard-customer.ps1 -CustomerNumber "1234" -CustomerName "Musterfirma"
```

Deletes the app registration (which also revokes its folder grant). Pass
`-DriveId`, `-FolderId`, and `-ArchiveParentFolderId` to move the backup
folder into an archive location instead of leaving it in place.

### 5. Monitoring certificate expiry

Run `tools/report-cert-expiry.ps1` on a schedule (e.g. weekly) to list all
customer certificates and flag any expiring within 60 days. Home Assistant
itself also raises a repair issue starting 30 days before a certificate
expires, and triggers its reauth flow once it has actually expired
(specification §9).

## Restoring a gateway

See [`docs/restore.md`](docs/restore.md).

## Security notes

- One Entra ID app registration **per customer**, each with `write` access
  to **exactly one folder** — never the whole drive. A compromised gateway
  can affect at most its own backup folder (specification §5, §13).
- Certificate authentication is the default; client secret is supported as
  a fallback. Neither is ever logged, and diagnostics redact both plus any
  passphrase (specification §4, §9).
- Home Assistant stores config entries unencrypted under `.storage` on the
  gateway itself — the certificate/secret there is scoped to one folder, so
  the blast radius of a compromised gateway stays limited to that folder
  even if `.storage` is read (specification §6.4).
- This integration only ever talks to `login.microsoftonline.com`,
  `graph.microsoft.com`, and the Graph-issued upload-session URL. No
  telemetry (specification §13.7).

## Testing

```bash
pip install -r requirements_test.txt
ruff check custom_components tests
ruff format --check custom_components tests
mypy custom_components/secudomo_onedrive_backup --ignore-missing-imports
pytest tests
```

All Graph calls in tests are either against a local fake `aiohttp` server
(`tests/test_graph.py`, exercising the real request/response path) or a
mocked `GraphClient`/`SecuDomoGraphAuth` (the config flow and backup agent
tests) — none of it talks to the real Microsoft Graph API. See the warning
under [Status](#status).

## License

Apache-2.0, see [`LICENSE`](LICENSE). This project includes code originally
from Home Assistant Core — see [`NOTICE`](NOTICE) for attribution and the
upstream commit this fork is based on.
