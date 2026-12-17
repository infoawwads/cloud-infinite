# Verification plan · Cloud Infinite

[Documentation home](README.md) · Device acceptance tests pending

Use synthetic media and dedicated test accounts. Never run destructive scenarios against a personal library. Record commit, device, OS, provider build, initial state, observed result and redacted evidence for each case. Repeat critical paths on Android and iOS.

## Local prototype

Run the [Dart checks](CONTRIBUTING.md#check-the-dart-prototype) to exercise the [transfer tests](packages/transfer_core/test/transfer_test.dart). They cover parts of three cases.

| Case | Simulated evidence | Still needs device evidence |
|---|---|---|
| T04 | Competing workers, lost acknowledgement, failed confirmation write, ambiguous replies and cancellation | Real process termination, durable transactions and provider reconciliation |
| T13 | Rejection of a different account or self-chat and mismatched receipts | Session expiry, logout cleanup and isolation of logs and caches |
| T14 | Timeout preserves confirmation and verified absence changes it to missing | External Telegram deletion and conflicts between devices |

These tests share memory across worker instances. A passing run leaves the full acceptance cases below open.

## Acceptance matrix

| Case | Requirement | Exercise | Pass condition |
|---|---|---|---|
| T01 | FR-01 | Try an expired code, additional challenge and restart | Correct next prompt appears. A valid session resumes without storing the password. |
| T02 | FR-02 | Include an unrelated PDF and a copied marker. Import only the PDF. | No message is changed. The copied marker confers no delete authority. |
| T03 | FR-03 | Select two files and an oversize fixture | Accepted files preserve bytes. Rejected item has a reason. |
| T04 | FR-04, NFR-05 | Kill the app before dispatch, during transfer and after remote acceptance. Race cancel against confirmation. | Each job reconciles or is explicitly unresolved. No blind repeat send. |
| T05 | FR-05 | Move a favourite, rename it, then attempt a folder cycle | Reference stays stable, no resend occurs and the cycle is blocked. |
| T06 | FR-06, NFR-01 | Seed 10,000 rows, disable network, run 100 filtered queries with vault locked | Results match fixtures, exclude private data and meet p95 target. |
| T07 | FR-07 | Mix confirmed, pending, missing, hidden and pinned records during a partial scan | Correct scoped total, no double counting and visible scan status. |
| T08 | FR-08 | Pin PDF, clear cache, restart offline and try an unsupported file | PDF opens. Unsupported type requires explicit handoff. |
| T09 | FR-09 | Start with backup off. Enable one album on Wi-Fi, rescan, then revoke access | No premature upload or duplicate. Unselected albums remain untouched. |
| T10 | FR-10 | Restore on a fresh phone with recovery key. Repeat with wrong secret, modified bytes and truncated payload. | Only valid restore opens. No partial plaintext persists on failure. |
| T11 | FR-11 | Restore with valid, absent, corrupt and wrong-account snapshots | Valid organization returns. Other cases preserve healthy data and report limitations. |
| T12 | FR-12 | Test unpin, hide, cancellation, rejected delete and confirmed delete | Only approved managed remote deletion removes the Telegram message. |
| T13 | FR-13, NFR-04 | Log out mid-job and sign in as another account. Inspect logs, snapshots and cache. | No old job resumes or private content leaks. Remote originals remain. |
| T14 | FR-14 | Rename the same folder on two phones. Simulate timeout, then external removal. | Both edits survive for review. Only confirmed absence marks a file missing. |
| T15 | FR-15 | Export a mixed folder, cancel once, then repeat with low disk space | Plaintext warning appears. Completion report lists successes and failures. Originals remain. |
| T16 | NFR-02 | Profile two large files with a 2:1 size ratio on the same device | Memory remains bounded. Temporary storage is reported. |
| T17 | NFR-03 | Navigate with TalkBack and VoiceOver, dark theme, 200% text and reduced motion | Primary operations remain reachable, named and legible. |

## First end-to-end demonstration

1. Record the SHA-256 digest of a synthetic photo. Upload it in Normal mode to Travel and wait for remote confirmation.
2. Restart the app, locate the photo, pin it and open it in airplane mode. Verify the digest of the exported original.
3. Enable encrypted organization backup and wait for snapshot confirmation. Add a vault document and record its digest separately.
4. On a clean second installation, sign in to the same test account. Restore the folder, unlock the vault with recovery material and compare both exported digests.
5. Delete only the test attachment after confirmation. Verify the other attachment survives. Retain a sanitized result report.

## Automation and release evidence

Use unit tests for state transitions and merge decisions, widget tests for dialogs and accessibility, and device tests for TDLib, secure storage, scheduling and recovery. Once Flutter code exists, run `dart format --output=none --set-exit-if-changed .`, `flutter analyze` and `flutter test`. Build Android and iOS separately. Fixture-only results cannot establish production integration.

Record each case as Pass, Fail, Blocked or Not run. Missing evidence is never a pass. Stop release for data corruption, unauthorized writes, leaked secrets, ambiguous irreversible actions or unrecoverable valid test fixtures.
