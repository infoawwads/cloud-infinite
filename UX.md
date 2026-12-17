# Experience and screen flows · Cloud Infinite

[Documentation home](README.md) · Design brief 0.1

## First session

Show a brief animated cloud mark, respecting reduced motion. Let users skip the introduction. Before connection, explain that the app creates a Telegram client session and intends to work in Saved Messages. Ask for media access only when the user selects media or enables backup.

```mermaid
flowchart TD
    A["Open app"] --> B{"Valid session?"}
    B -->|No| C["Disclosure and Telegram sign-in"]
    C --> D["Select restore or start fresh"]
    B -->|Yes| E["Unlock app if enabled"]
    D --> F["Home with scan status"]
    E --> F
    F --> G{"First action"}
    G --> H["Upload a file"]
    G --> I["Import selected attachments"]
    G --> J["Review recovery options"]
```

## Navigation

| Position | Primary task | Essential feedback |
|---|---|---|
| Home | Search, resume a transfer or open recents | Last sync, partial scan and confirmed logical size |
| Files | Browse nested folders in list or grid | Breadcrumbs, active filters and selection count |
| + | Open an action sheet | Photos, videos, files, camera and new folder. Show scanning only when available. |
| Photos | Browse a three-column timeline and zoom into a preview | Date headings, duration, pin and favourite indicators |
| Profile | Manage account, storage, security and backup | Masked number, connected state, recovery status and logout |

Keep each tab's scroll position. The plus action dismisses back to the originating tab. The transfer screen is reachable from Home and the active progress indicator.

## Upload interaction

1. Choose items and show their count, total known size and destination.
2. Offer **Normal** with “You can open these files in Telegram” and **Private Vault** with “You need your vault password or recovery key to open these files.”
3. For a new vault, confirm the user saved the recovery key before accepting sensitive uploads. Explain the required encrypted recovery records separately from optional folder backup.
4. Show duplicate choices without silently changing storage mode. Keep failures per file.
5. Show **Saved to Telegram** only after the send is confirmed. If organization backup is pending, show that status separately.

## Messages that prevent mistakes

| Situation | Suggested copy | Action |
|---|---|---|
| No connection | “You’re offline. Files saved on this phone are still available.” | View offline files |
| Folder backup disabled | “Your folders and favourites are saved only on this phone.” | Set up recovery |
| Vault locked | “Unlock your vault to view private files.” | Unlock |
| Local removal | “Remove the download from this phone? Your Telegram copy stays.” | Remove download |
| Hide | “Hide this item on this phone? It may appear again after reinstalling.” | Hide item |
| Permanent deletion | “Delete this attachment from Telegram? Other devices may lose access. Exported copies will remain.” | Delete from Telegram |
| Missing attachment | “We couldn’t find the Telegram attachment. Keep any downloaded copy.” | Export local copy |
| Interrupted upload | “Checking whether Telegram received this file.” | View status |

## Visual system

Use Inter locally with a 28 px title, 18 px section heading, 15 px filename and 14 px body as scalable starting sizes. Use an 8 px spacing scale, 20 px page inset, 16 px cards and 52 px primary buttons. Keep list rows flat. Reserve an indigo overview card for actual totals.

| Token | Light | Dark |
|---|---|---|
| Background | #F7F8FC | #0D0E13 |
| Surface | #FFFFFF | #17181F |
| Primary | #5654E8 | #9694FF |
| Main text | #171821 | #F5F5FA |

Validate contrast in context. Pair every status color with text or an accessible icon. Announce transfer milestones without reading each byte change. Provide alternatives to long press and pinch. Mask previews when the app enters the switcher.
