# Graph permissions spike (specification §5)

## Status: not yet verified against a live tenant

This document was prepared without access to a real Microsoft Entra ID
tenant or Microsoft 365 subscription, so **none of the behavior below has
been empirically verified**. It documents the expected behavior based on
Microsoft's public documentation for the `Files.SelectedOperations.Selected`
application permission (the "limited/selected file access" model for Graph
file APIs), and states clearly which parts are assumption versus confirmed
fact. **Before relying on this integration for any customer, a SecuDomo
admin must run through the checklist below against a real test tenant and
test folder, and update this document with the actual results**, per
specification §5 and the acceptance criteria in §14.

## What the integration assumes

1. **Granting access**: `POST /drives/{drive-id}/items/{item-id}/permissions`
   with `roles: ["write"]` and a `grantedToIdentitiesV2` entry naming the
   app's service principal (by `application.id`) grants that one app
   `write` access to that one item (and, per Microsoft's documented
   behavior for this permission type, its children) — and to nothing else
   in the drive.
2. **Children operations work with `write`**: listing children
   (`GET .../children`), creating new files under the folder (including via
   `createUploadSession` for a not-yet-existing filename), downloading
   existing files, and deleting files should all be permitted by the
   `write` role on the folder.
3. **Folder/item GET works**: `GET /drives/{drive-id}/items/{folder-id}` and
   `GET /drives/{drive-id}/items/{folder-id}/children` should both succeed
   with only this folder-scoped grant — no broader permission should be
   required just to resolve the folder itself.
4. **No drive-level access**: the app should **not** be able to call
   `GET /drives/{drive-id}` (the drive resource itself, as opposed to one of
   its items) or list/search drives, since its grant is scoped to specific
   items, not the drive. **Quota (`drive.quota`) is therefore assumed to be
   unavailable**, which is why this integration has no storage sensors
   (specification §9) — it only exposes "last successful backup" and "last
   upload status", both tracked locally by the backup agent rather than
   read from Graph.
5. **Subfolders**: not used by this integration (backups and metadata are
   written flat into the one configured folder), so subfolder behavior
   under this permission was not investigated.

## Verification checklist (run this before production use)

For each item, record the actual HTTP status and response, not just
pass/fail — a failure's error body usually says which permission Graph
thinks is missing, which is the fastest way to find the right fallback.

- [ ] Create a test app registration with **only**
  `Files.SelectedOperations.Selected` (application), admin-consented.
- [ ] Grant it `write` on one test folder via the permissions endpoint above.
- [ ] `GET /drives/{drive-id}/items/{folder-id}` → expect 200.
- [ ] `GET /drives/{drive-id}/items/{folder-id}/children` → expect 200 (even
  when empty).
- [ ] `POST .../items/{folder-id}:/{name}:/createUploadSession` for a
  filename that does not yet exist → expect 200 with an `uploadUrl`, then
  complete the upload via that URL (no `Authorization` header) → expect the
  file to appear in the folder.
- [ ] `PUT .../items/{folder-id}:/{name}:/content` for a small file → expect
  200/201.
- [ ] `GET .../items/{folder-id}:/{name}:/content` for a file created above
  → expect 200 with the file's bytes.
- [ ] `DELETE .../items/{folder-id}:/{name}:` → expect 204.
- [ ] `GET /drives/{drive-id}` (the drive itself, not an item) → expected to
  **fail** with 403; confirm this and record the actual error body.
- [ ] From a **second** app/customer with its own folder grant, confirm it
  **cannot** read or write the **first** customer's folder (isolation test,
  also required standalone by specification §14's acceptance criteria).

## If a step fails

Document the exact failure here, then evaluate the fallback permissions the
specification calls out before changing anything in code:

- Role `owner` instead of `write` on the folder (broader than intended, but
  still item-scoped).
- `ListItems.SelectedOperations.Selected` in addition to the Files
  permission, if listing children specifically is the blocked operation.

**Stop and raise this with SecuDomo before implementing a fallback** — it
changes the security model this integration was built around (specification
§13, least privilege).

## Upstream SDK note (specification §3, item 5)

The original `onedrive_for_business` integration this was forked from uses
`onedrive-personal-sdk`, a client built around delegated OAuth2 and
root-relative/path-based addressing — it does not address items purely by
`drive_id` + `item_id` the way this integration needs for app-only,
folder-scoped access. For that reason, this fork replaced it entirely with
a small hand-rolled Graph client (`custom_components/secudomo_onedrive_backup/graph.py`,
built on `aiohttp`) rather than adapting that SDK. That client implements
only the operations this integration needs (see the checklist above) and
has its own test suite (`tests/test_graph.py`) run against a local fake
server — but those tests verify the client's *request/response handling*
(retries, auth-header placement, chunking), not that Microsoft Graph's real
API behaves the way this document assumes. That gap is exactly what the
checklist above is for.
