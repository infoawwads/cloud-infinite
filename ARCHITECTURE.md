# System architecture · Cloud Infinite

[Documentation home](README.md) · Proposed design 0.1

## System boundary

The app runs on the owner's device. Telegram is the only planned remote file provider. A provider adapter keeps Telegram-specific references and authorization updates out of Flutter widgets. No bot token, shared channel, developer relay or Cloud Infinite login is part of this design.

```mermaid
flowchart TD
    subgraph Phone
        UI["Flutter screens and GoRouter"] --> P["Riverpod controllers"]
        P --> R["Account-scoped repositories"]
        R --> DB["Drift and encrypted SQLite"]
        R --> Q["Durable transfer queue"]
        R --> V["Vault and key storage"]
        Q --> V
        Q --> T["TDLib adapter"]
        R --> T
        Q --> D["Protected cache and offline pins"]
    end
    T <--> S["Telegram Saved Messages"]
```

## Responsibilities

| Component | Owns | Must avoid |
|---|---|---|
| App shell | Routing, session gates, theme, accessibility | Rendering production demo data |
| Library repository | Folder edits, search, totals, hide state | Calling Telegram for each list row |
| Telegram adapter | Authorization, self-chat resolution, paginated history, send and receive events | Exposing session secrets to widgets |
| Transfer coordinator | Queue, bounded parallelism, reconciliation and retries | Treating uploaded bytes as proof of message delivery |
| Vault service | Key lifecycle, authenticated encryption, lock and protected previews | Returning plaintext before authentication succeeds |
| Recovery service | Snapshot validation, account checks, conflict reporting | Replacing a healthy index on partial scan |
| Platform adapters | File picker, scoped media access, background requests, sharing | Assuming a scheduled job will run on time |

## Upload and reconciliation

```mermaid
sequenceDiagram
    actor Owner
    participant UI as Flutter
    participant DB as Local store
    participant Job as Transfer worker
    participant TG as TDLib and Telegram
    Owner->>UI: Confirm files, destination and mode
    UI->>DB: Commit file UUID and queued job
    Job->>DB: Claim job for active account
    Job->>Job: Check policy and prepare protected payload
    Job->>TG: Send document to resolved self-chat
    TG-->>Job: Progress and final send event
    alt Confirmed
        Job->>DB: Commit final reference and completion
        DB-->>UI: Refresh counts
    else Outcome unknown
        Job->>DB: Mark for reconciliation
        Job->>TG: Look up existing send before retry
    end
```

Initial proposal for parallelism is two active transfers, adjustable after profiling. Pause dispatch when the network preference fails. Respect provider wait intervals. Use backoff for transient errors and explicit intervention for invalid sessions, missing source files or insufficient space. If cancellation races with confirmation, report the actual result and offer separate deletion.

## Local transfer prototype

The [Dart coordinator](packages/transfer_core/lib/cloud_infinite_transfer.dart) models a single prepared upload. The caller binds the provider to one verified account and self-chat and assigns stable operation and file IDs. The journal must commit each phase change atomically, conditional on the previous phase.

| Starting phase | Event | Result |
|---|---|---|
| Queued | Cancellation wins the claim | Cancelled. No send. |
| Queued | Worker wins the claim | Commit unresolved before calling the provider once. |
| Unresolved | Send reply or complete lookup yields one verified matching receipt | Store confirmed and the final message ID together. |
| Unresolved | Timeout, incomplete lookup, ambiguous or mismatched receipt | Keep unresolved. A later attempt performs a lookup only. |
| Confirmed | Provider verifies absence | Mark missing and keep the original reference. |

A crash after claiming but before sending can leave a job unresolved indefinitely. Safe retries after a proven rejection and operator resolution still need design. The [example](packages/transfer_core/example/main.dart) recreates a worker over memory. A durable implementation must enforce unique operation IDs per account, survive process termination and bind each receipt to a verified message.

## Adapter contracts

These are proposed internal operations, independent of native method names.

| Operation | Input | Output or failure |
|---|---|---|
| observeSession | Local account context | Authorization challenges, ready identity or expired state |
| resolveSelfChat | Authenticated identity | Verified Saved Messages destination or blocked operation |
| scanPage | Account, cursor, page limit | Attachments and next cursor or incomplete status |
| sendDocument | Prepared source, operation ID, file UUID | Progress, final reference, rejection or uncertain outcome |
| fetchAttachment | Account, chat and message reference | Protected local bytes or missing, offline or interrupted state |
| deleteManaged | Verified reference and confirmation tied to it | Confirmed, rejected or unresolved result |

Never expose an arbitrary destination through the upload UI. A versioned caption marker helps discovery. It is user-editable and cannot authorize deletion. Resolve current file handles from durable message references as needed.

## Project layout

Keep routing and themes in `lib/app`, database and security primitives in `lib/core`, screen-specific controllers and views in `lib/features`, and TDLib bindings in `lib/integrations/telegram`. Put shared domain types in `lib/shared`. Inject a fixture repository only in an explicitly labelled development build.

## Engineering decisions still open

- Validate a maintained TDLib binding on real Android and iOS devices, including authorization, native packaging, cancellation and session teardown.
- Select an encrypted SQLite driver compatible with Drift. Test migration, journal protection and key loss. Drift alone is insufficient evidence of encryption.
- Benchmark a reviewed streaming encryption library on both platforms. Confirm lock behavior and available temporary disk space before large transfers.
- Resolve platform eligibility before distribution. See [privacy review](PRIVACY.md) and [TDLib documentation](https://core.telegram.org/tdlib).
