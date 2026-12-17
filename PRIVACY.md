# Privacy and platform review

[Documentation home](README.md) · Engineering review draft · 17 December 2026

This describes the intended data flow. A release privacy notice must reflect the actual build, operators, dependencies, distribution regions and support contact.

## Data inventory

| Data | Destination | When it leaves the phone | Retention and control |
|---|---|---|---|
| Authentication challenges | Telegram through TDLib | User connects or reauthorizes | No app-owned code or password history. Clear local session state on logout. |
| Normal files | Personal Saved Messages | Explicit upload or authorized backup | Telegram copy remains after logout. Remote deletion is a separate action. |
| Vault files | Personal Saved Messages | After local encryption and consent | Encrypted attachments and key records remain subject to provider availability. |
| Folder organization | Encrypted device index | Only when encrypted snapshot backup is enabled | Explain existing remote versions before disabling future backup. |
| Searches and thumbnails | Device storage | No external search or preview service | Allow cache and history cleanup. Keep vault previews protected. |
| Exported files | Destination chosen by owner | Explicit export or share | Receiving apps and independent copies are outside app cleanup. |

The initial design excludes third-party analytics and advertising SDKs. Review actual network traffic before making this claim publicly. Remote activity can expose timing and approximate size. Normal Saved Messages do not offer the vault's client-side protection. See the [Telegram security FAQ](https://telegram.org/faq#q-how-secure-is-telegram).

## Consent and deletion

- Explain session scope before login. Request media, camera and notification permissions only at the feature that needs them.
- Treat automatic backup, album selection, organization backup and vault recovery records as separate choices. Disabling future backup must not silently erase existing uploads.
- Hide affects this phone. Remove download affects a local copy. Delete from Telegram requires a separate confirmation showing the selected scope. Imported attachments are read-only for remote deletion in the first release.
- Warn about pending uploads and local-only organization before logout. Never delete source photos, user exports or Telegram uploads during local cleanup.

## Provider review before release

| Source | Relevance | Required decision |
|---|---|---|
| [Telegram API Terms §1.3](https://core.telegram.org/api/terms) | Third-party clients have basic functionality obligations. A self-chat-only interface raises a compatibility question. | Document a supportable eligibility decision and any required changes. Seek clarification where uncertain. |
| [Telegram Bot Developer Terms](https://telegram.org/tos/bot-developers) | The restriction on divergent external services expressly mentions cloud storage sites. | Exclude a bot-based storage service. Bot terms do not establish TDLib eligibility. |
| [Obtaining an API ID](https://core.telegram.org/api/obtaining_api_id) | The project needs its own application registration. | Define credential provisioning for maintainers and contributors. Keep real credentials out of Git. |

Record the review date, owner, terms version and outcome before a public build. If eligibility remains unresolved, keep Telegram distribution on hold. Continue with local fixtures or evaluate a permitted provider. Maintain independent branding and never imply official affiliation.

## Before publishing a privacy notice

Inventory bundled SDKs, support channels and retention periods. Verify platform privacy disclosures against actual permissions and traffic. Document how to request help, export files, terminate sessions and remove remote records without losing access unintentionally.
