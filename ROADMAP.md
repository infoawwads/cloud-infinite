# Delivery roadmap · Cloud Infinite

[Documentation home](README.md) · Proposed milestones, with no promised dates

| Stage | Deliverable | Exit evidence |
|---|---|---|
| 0 · Feasibility | Platform review, license decision and provider-independent local prototype | Eligibility decision recorded or a permitted alternative selected. Public source licensing agreed. |
| 1 · File round trip | Flutter shell, account isolation, TDLib adapter and persistent queue | One real test image survives send, restart, second-device lookup and byte comparison |
| 2 · Library | Folder tree, search, gallery, transfer states and offline pins | Demonstrate an offline ticket, folder move without resend and accurate totals |
| 3 · Recovery | Optional encrypted snapshots, staged rebuild and conflict review | Recover from a fresh installation and preserve conflicting edits |
| 4 · Private Vault | Key setup, verified restore, lock, protected previews and export | Security review plus cross-platform recovery and corruption tests |
| 5 · Backup and beta | Album consent, network restrictions, duplicate handling and interruption recovery | Device evidence for restricted background execution and permission revocation |
| 6 · Release | Accessibility, maintenance guides, privacy disclosures, reproducible builds and support process | All required tests pass, distribution requirements resolved and release notes reviewed |

The [local demo](README.md#run-the-upload-recovery-demo) covers the transfer portion of stage 0. Licensing and provider eligibility remain open.

## First issues for contributors

- **Product** — Run the ticket and passport walkthrough with five volunteers using synthetic documents. Record where storage modes or deletion labels cause confusion.
- **Engineering** — Exercise the [journal contract](ARCHITECTURE.md#local-transfer-prototype) with a persistent test store. Kill the worker after claiming and again after remote acceptance. Verify that neither restart causes a second send.
- **Data** — Create fixtures for a folder cycle, a deleted parent, two competing snapshots and a corrupt record.
- **Design** — Prototype the upload sheet, vault recovery confirmation and missing-file screen in both themes with large text.
- **Quality** — Turn T03, T04 and T11 into repeatable device procedures with redacted evidence.

## Decisions awaiting maintainers

| Question | Proposed direction | Why it matters |
|---|---|---|
| Which license? | Select explicitly before accepting code | Contributors need clear reuse and redistribution terms |
| Which provider if Telegram eligibility remains unclear? | Evaluate user-selected storage behind the same interface | Avoid coupling library features to one provider |
| What is the maximum supported file? | Use verified account limits and tested device constraints | Avoid misleading capacity claims |
| How long should snapshots remain? | Keep prior verified versions and offer explicit cleanup | Balance recovery against retained personal history |
| What happens to vault backup while locked? | Queue until the owner unlocks | Avoid retaining unlocked secrets for convenience |

See the [SRS](SRS.md), [test matrix](TEST-PLAN.md) and [contribution guide](CONTRIBUTING.md).
