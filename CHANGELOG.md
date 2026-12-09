# Changelog

All notable changes to this project will be documented in this file.

## [0.1.0] - Unreleased

Initial implementation per `spezifikation.md`. Forked from Home Assistant
Core's `onedrive_for_business` (tag `2026.12.0`, commit
`7574142344f54a1d052918c7ecb7c5172f2a7dcb`) and rebuilt around app-only
authentication and a single, pre-provisioned backup folder. See `NOTICE`
for the full list of changes from upstream.

### Added
- App-only Microsoft Graph authentication (certificate or client secret)
  via MSAL (`auth.py`).
- A minimal Graph client addressing items by drive/item ID or path, with
  retry/backoff on throttling and transient errors, and chunked large-file
  upload (`graph.py`).
- Config flow: tenant/app/folder setup with credential, folder-access, and
  write-test validation; reauth; reconfigure; an optional base64
  provisioning code (`config_flow.py`).
- Backup agent using a `backup_id`-based file naming scheme, with
  upload-session retry-once-on-expiry and cleanup-on-failure (`backup.py`).
- "Last successful backup upload" and "last upload status" sensors,
  updated directly by the backup agent rather than polled (`sensor.py`).
- Diagnostics with credential redaction (`diagnostics.py`).
- A certificate-expiry repair issue, warning 30 days ahead and triggering
  reauth after expiry (`repairs.py`).
- Provisioning tooling: `tools/provision-customer.ps1`,
  `tools/offboard-customer.ps1`, `tools/report-cert-expiry.ps1`.
- Test suite (`pytest`) for the config flow, backup agent, Graph client,
  diagnostics, and repairs; CI running `ruff`, `mypy`, `pytest`, `hassfest`,
  HACS validation, and a release-tag/`manifest.json` version check.
- `docs/graph-permissions.md` (Graph permission model and verification
  checklist — **not yet run against a real tenant**) and `docs/restore.md`.

### Fixed
- `icons.json` used an invalid schema for the certificate-expiry repair
  issue (`issues.certificate_expiring.default`); issue icons only support a
  `fix_flow` sub-key, and this one isn't fixable. Found by running the real
  `hassfest` validator, which otherwise rejected the whole integration.
- Brand assets were placed at a repo-root `brand/` directory; HACS only
  recognizes a repository-local brand icon at
  `custom_components/secudomo_onedrive_backup/brand/`. Found by running the
  real HACS repository validator (`hacs/integration`), which fails the
  whole repository without either a local icon at that path or the domain
  being listed in the Home Assistant brands repository.

### Known gaps before production use
- The Graph permissions spike (specification §5) has not been run against
  a real Microsoft Entra ID tenant. See the warning in `README.md` and the
  checklist in `docs/graph-permissions.md`.
