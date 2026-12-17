# Product requirements · Cloud Infinite

[Documentation home](README.md) · Product draft 0.1

## The problem

People send tickets, photos, voice notes and documents to themselves. Months later, remembering a filename or scrolling through messages is a poor way to find a file. A second problem appears when a phone is replaced. The attachments may survive while the user's organization disappears.

**Product promise.** Give users a predictable way to save, find and recover personal files. Always show whether a file is on this phone, confirmed in Telegram or waiting to upload.

## Who benefits?

| Person | Job | Evidence the design works |
|---|---|---|
| Traveller | Find a ticket with no signal | Opens a pinned PDF in airplane mode after restarting |
| Student | Organize notes across subjects | Moves a document without a new upload and finds it by its display name |
| Family photographer | Back up selected albums | Sees what succeeded, what failed and when backup last ran |
| Privacy-conscious user | Protect a sensitive scan | Restores it on a clean device using the recovery key and available vault records |

## Proposed scope

| Stage | Included | Reason |
|---|---|---|
| Feasibility prototype | Real login, one normal upload, restart, download, clean-device lookup | Tests the provider dependency before polishing screens |
| Private beta | Folder tree, search, gallery, offline pins, transfers, safe deletion, metadata restore and vault trial | Tests whether people can trust what they see |
| First public release | Reviewed vault, optional album backup, export, onboarding, accessibility and support guidance on both platforms | Makes the core workflow usable without developer help |
| Later | Document scanning, editable albums, advanced playback, copy semantics and automatic conflict merging | Each introduces additional permissions, storage or conflict decisions |

Public links, face recognition, team drives, a shared bot and a hosted file relay are outside the first release. The app must never claim unlimited capacity, guaranteed retention or end-to-end encryption in Normal mode.

## Success criteria for a pilot

Use consenting participants and synthetic files. Record aggregate observations locally. These are proposed pass criteria, with no usage or adoption claims.

- At least 8 of 10 first-time participants save and reopen a file without help.
- At least 9 of 10 can explain which delete action affects Telegram before pressing it.
- All scripted restore samples match the original bytes. Any mismatch blocks release.
- No test modifies an unrelated Saved Message. No cross-account results appear.

## Constraints and trade-offs

A developer-operated storage service is outside scope. This keeps the transfer path simple but makes availability dependent on Telegram, account access and device scheduling. Users need an independent copy of irreplaceable files. Store accounts, support, maintenance and review can still cost money.

**Decision to validate first.** Determine whether a storage-focused client can satisfy Telegram's API terms. If unresolved, continue local work with fixtures and evaluate a user-selected storage provider before committing to distribution. See [platform review](PRIVACY.md).
