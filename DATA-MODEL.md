# Data model and recovery · Cloud Infinite

[Documentation home](README.md) · Logical design 0.1

## Identity rules

Use a separate encrypted database and storage namespace per account. The account identity must match before opening an index, resolving a message or resuming a job. A file UUID represents one logical attachment. The remote locator combines account, chat and final message identifiers. Re-resolve temporary TDLib handles after a restart or device change.

```mermaid
erDiagram
    ACCOUNT ||--o{ FOLDER : owns
    ACCOUNT ||--o{ FILE : indexes
    FOLDER o|--o{ FOLDER : contains
    FOLDER o|--o{ FILE : groups
    FILE ||--o{ JOB : tracks
    FILE ||--o| LOCAL_COPY : retains
    ACCOUNT ||--o{ SNAPSHOT : versions
```

| Entity | Essential fields | Rule |
|---|---|---|
| Account | account_id, self_chat_id, cursor, last_complete_scan | Cursor advances after committing a page |
| Folder | uuid, parent_uuid, display_name, revision, deleted_at | Root has no parent. Reject cycles and cross-account links. |
| File | uuid, origin, mode, folder_uuid, original_name, display_name, MIME, byte_size, digest, favourite, created_at, updated_at | Keep private fields in the vault-protected index. Exclude locked contents from ordinary search. |
| Remote reference | file_uuid, chat_id, final_message_id, state, optional remote hint | Unique confirmed chat and message pair within an account |
| Job | operation_uuid, file_uuid, direction, state, attempt, source_handle, acknowledged_bytes, next_retry | One active claim per operation. Recheck source access after restart. |
| Local copy | file_uuid, protected_path, pinned, verified_at | Cache eviction skips pins. Paths never sync. |
| Snapshot | uuid, parent_uuid, schema_version, device_id, created_at, remote_ref | Immutable versions. Retain prior valid versions until restore is verified. |

Index folder membership, normalized display name, date and transfer state. Use a scoped content digest for duplicate detection within an account and storage mode. A Normal copy must never silently satisfy a Vault upload. A matching digest alone cannot authorize removal.

## Transaction boundaries

1. Allocate file and operation UUIDs, then commit the pending record and job together.
2. Prepare the payload and persist correlation information before dispatch. Keep user filenames out of vault captions.
3. Persist the final reference and mark the job confirmed atomically. Schedule optional organization backup separately.
4. If the app stops between sending and committing, reconcile against provider state first. Show an unresolved job if a unique match cannot be established.
5. Count distinct confirmed visible files by original byte size. Exclude snapshots, key envelopes, thumbnails, hidden files, incomplete jobs and missing attachments.

## What survives reinstall?

| Available material | Expected result |
|---|---|
| Normal attachment and recognizable marker | Rebuild basic file details after account verification |
| Unmarked or imported attachment | Offer selection. Leave unrelated messages alone. |
| Valid organization snapshot and its unlock material | Restore display names, folder tree and favourites for matching items |
| Vault payload, intact key records and valid unlock secret | Recover authenticated original contents |
| Snapshot but missing remote attachment | Show missing status. A catalog cannot recreate file bytes. |
| Prior device's cache paths, local hide flags or pins | Do not restore as downloaded. Offer a fresh download. |

## Restore procedure

```mermaid
flowchart TD
    A["Verify account and self-chat"] --> B["Scan pages into staging"]
    B --> C{"Scan complete?"}
    C -->|No| D["Keep current index and resume"]
    D --> B
    C -->|Yes| E{"Valid unlocked snapshot?"}
    E -->|Yes| F["Match UUIDs and verify references"]
    E -->|No| G["Offer partial rebuild"]
    F --> H["Review conflicts and missing items"]
    G --> H
    H --> I["Commit validated index atomically"]
```

Reject malformed records, unsupported schema versions, invalid authentication tags, wrong accounts and folder cycles. Keep the last healthy database when validation fails. Never infer deletion from a timeout. Vault records remain locked until their secrets are available.

## Concurrent edits

If device A renames Travel to Kerala while device B renames the same folder to Trips from the same parent snapshot, retain both candidate names. Show a conflict and let the owner select one. Preserve the other revision until the decision is saved. A newer device clock alone cannot decide the winner. Record deletion markers to prevent a stale snapshot from reviving deleted entries.

For the first release, use manual refresh and versioned snapshots with explicit conflict review. Automatic merging and incremental change logs require separate testing. See [key recovery](SECURITY.md).
