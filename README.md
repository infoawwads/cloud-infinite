# Cloud Infinite

**Your files. Your space.**
Local Dart prototype · Planned Flutter app for Android and iOS

Cloud Infinite would give people a searchable file manager for their own Telegram Saved Messages. A user could put a trip photo in a folder, keep a ticket offline and lock a passport scan in a private vault. The phone manages the library. Telegram holds the uploaded attachments. The design requires no Cloud Infinite account or developer-operated file server.

## Run the upload recovery demo

What if the server accepts a ticket but the phone loses the connection before it gets a reply? The [transfer prototype](packages/transfer_core/lib/cloud_infinite_transfer.dart) records the send attempt, then checks for an existing attachment when the worker restarts. An ambiguous result stays unresolved so the worker won't upload a second copy.

From the repository root, use [Dart](https://dart.dev/get-dart) 3.11.5, the version used in [CI](.github/workflows/transfer-core.yml).

```sh
cd packages/transfer_core
dart pub get --enforce-lockfile
dart run example/main.dart
dart test
```

The demo uses synthetic IDs, an in-memory journal and a [simulated provider](packages/transfer_core/example/fixtures.dart). It needs no Telegram account or personal files. After installing dependencies you can run it offline.

```text
Lost acknowledgement: unresolved
After lookup: confirmed (1 send)
Offline: confirmed
Verified deletion: missing
```

The [test plan](TEST-PLAN.md#local-prototype) lists what this simulation covers. There is no installable mobile app, persistent database or live Telegram integration yet.

## Planned experience

A traveller saves a train ticket in Normal mode so he can open it in Telegram too. The traveller pins it for the journey. The traveller saves a passport scan in Private Vault, which encrypts the scan before upload. Telegram shows an opaque attachment. On a new phone the traveller needs access to their Telegram account, the vault's recovery data and a valid unlock secret. A Telegram login alone cannot decrypt the scan.

```mermaid
flowchart TD
    A["Flutter app"] --> B["Connect through TDLib"]
    B --> C["Browse local index"]
    C --> D["Pick files or opt into backup"]
    D --> E{"Storage mode"}
    E -->|Normal| F["Original document"]
    E -->|Vault| G["Encrypt on device"]
    F --> H["Transfer queue"]
    G --> H
    H --> I["Personal Saved Messages"]
    I --> J["Confirm and index"]
    J --> C
    J --> K["Optional encrypted folder snapshot"]
    K --> I
    I --> L["Fetch on another device"]
    L --> M["Unlock vault if needed"]
    M --> N["Preview or retain offline"]
```

## Get involved

Start with the [contribution guide](CONTRIBUTING.md) to suggest changes or the [roadmap](ROADMAP.md) to pick a first issue.

**License pending.** The intention is to release Cloud Infinite as open source. No license has been selected or granted in this repository yet.

## Reading guide

| Document | Decision it supports |
|---|---|
| [Product requirements](PRD.md) | Who needs the app and what belongs in the first release? |
| [Software requirements](SRS.md) | What must happen in each user scenario? |
| [Experience and screen flows](UX.md) | What will users see, including when something goes wrong? |
| [Architecture](ARCHITECTURE.md) | Which component owns each action? |
| [Data model and recovery](DATA-MODEL.md) | How do folders, attachments and restores fit together? |
| [Security design](SECURITY.md) | What can the vault protect and what can still be lost? |
| [Privacy and platform review](PRIVACY.md) | What leaves the device and what must be checked before release? |
| [Verification plan](TEST-PLAN.md) | How do we demonstrate each requirement? |
| [Delivery roadmap](ROADMAP.md) | What should be built first and what can block launch? |

## Project status

The mobile features, vault, performance targets and conflict rules are proposals. The [platform review](PRIVACY.md#provider-review-before-release) remains open. Telegram distribution is on hold pending an eligibility decision.
