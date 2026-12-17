# Software requirements specification · Cloud Infinite

[Documentation home](README.md) · Proposed release 1 · Draft 0.1

## 1. Purpose and boundary

Cloud Infinite is a Flutter application for Android and iOS. One active Telegram account per app session is proposed. The owner controls all imports, uploads and deletions. The OS supplies file selection, secure storage and scheduling. TDLib is the proposed integration boundary. There is no Cloud Infinite identity service.

**Managed** means the app has a verified association between a record and an uploaded attachment. **Imported** means the owner explicitly chose an existing attachment. **Pinned** means a verified local copy is retained across cache cleanup. **Confirmed** means the remote send succeeded and the final message reference was recorded. **Must** marks a release requirement. **Should** marks a preferred behavior.

## 2. Functional requirements

| ID | Required behavior | Acceptance condition |
|---|---|---|
| FR-01 | Disclose the independent Telegram client session before connecting. Follow TDLib authorization updates, including additional challenges. | A valid session resumes. Expired codes allow correction. No password or code is persisted by app logic. |
| FR-02 | Scope indexing to managed attachments. Offer explicit, selective import. | An unrelated saved PDF stays untouched until selected. Import creates a reference without resending it. |
| FR-03 | Offer multi-select, destination and storage mode before queuing. Preserve original bytes. | A normal image sent as a document downloads with the same digest. An oversize selection displays a reason before transfer where limits are known. |
| FR-04 | Persist jobs, honor network preferences, show real progress and support cancellation, retry and restart reconciliation. | A lost acknowledgement causes a lookup before retry. A pending job never counts as confirmed. |
| FR-05 | Support nested folders, display renames, moves, favourites and multi-selection. | Moving a file preserves its remote message. Moving a folder into its descendant is rejected. |
| FR-06 | Provide local search by name, extension and folder with size, date, favourite and offline filters. | A cached index works offline. Queries stay on the device. Locked vault items remain hidden. |
| FR-07 | Show a dashboard, recent items, category counts and a date-grouped gallery. | Totals count distinct confirmed available attachments in the visible scope. Partial scans are labelled. No capacity percentage appears. |
| FR-08 | Preview supported images, audio, video, PDFs and text locally. Support offline pins and explicit export. | A pinned PDF survives cache cleanup. Unsupported types offer a safe external-open prompt. |
| FR-09 | Keep automatic backup off until the owner selects albums, storage mode and network preferences. | Revoking permission stops scanning. An unchanged item in the same backup scope does not upload twice. |
| FR-10 | Offer Private Vault with local encryption, recovery setup, lock and integrity checks. | A fresh device with available records and a valid secret recovers a sample. Altered data fails closed. |
| FR-11 | Offer opt-in encrypted organization snapshots and clean-install recovery. | A valid snapshot restores folder relationships and favourites. Missing snapshots trigger an honest partial restore. |
| FR-12 | Separate removal of an offline copy, hiding an item and permanent deletion. | Only a confirmed, eligible managed item can trigger remote deletion. Cancel leaves all copies unchanged. |
| FR-13 | Isolate account data. Provide logout and session-expiry handling. | Logout stops jobs and clears local account state without sending a remote file deletion. Another account sees no prior thumbnails. |
| FR-14 | Detect externally missing messages and conflicting organization edits. | An offline timeout is never treated as deletion. Concurrent organization changes require review or preserve both versions. |
| FR-15 | Provide an independent export of accessible originals and organization. | A selected folder can be exported to a user-selected destination with a completion report and explicit plaintext warning for vault items. |

## 3. Quality requirements

Proposed performance targets must be profiled on named Android and iOS reference devices. Record OS, hardware, dataset and build mode with results.

| ID | Release criterion |
|---|---|
| NFR-01 | For 10,000 synthetic indexed files, p95 local query time is at most 250 ms across 100 warm queries, excluding input debounce. |
| NFR-02 | A large upload or download uses bounded buffers. Doubling a large file's size must not double peak app memory. Record peak memory and temporary disk use. |
| NFR-03 | Support light and dark mode, screen readers, reduced motion, 200% text and touch targets of at least 48 logical pixels. No critical action may be clipped. |
| NFR-04 | No raw credentials, private names, content, recovery secrets or sensitive paths in app logs, crash reports or notifications. Encrypt the index and protect keys with platform storage. |
| NFR-05 | After forced termination at each durable transfer state, recovery must show one confirmed item or an explicit unresolved job. Never silently discard or duplicate a transfer. |

## 4. External interfaces and failures

The user interface reads account-scoped repositories. Native adapters expose authorization, message history, transfer events, secure storage, file access and OS scheduling. No public HTTP API is planned. See [architecture](ARCHITECTURE.md).

For denied permissions, offer a manual picker. For low disk space, preserve existing pins and show the space needed where known. For platform delays, display waiting status and honor the supplied retry time. For expired sessions, suspend jobs until the same account returns. Never substitute demo data in production.

## 5. Acceptance

Every requirement maps to a case in the [test plan](TEST-PLAN.md). Public release depends on the [roadmap gates](ROADMAP.md), including platform eligibility, recovery testing and independent security review.
