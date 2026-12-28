# PromptDuet

**Turn your AI chats into a 12-second record.** Each second plays two hours of your day. Draw a rhythm, listen to a friend’s part, or meet the little musician who keeps your hours.

[**▶ Play the demo**](https://kkllhhgg.github.io/PromptDuet/) · [Draw a record](https://kkllhhgg.github.io/PromptDuet/#draw) · [中文说明](README.zh-CN.md) · [Studio guide](docs/guide.md) · [Release notes](https://github.com/kkllhhgg/PromptDuet/releases/latest)

[**Windows app ↓**](https://github.com/kkllhhgg/PromptDuet/releases/latest/download/PromptDuet.exe) · [**Offline HTML ↓**](https://github.com/kkllhhgg/PromptDuet/releases/latest/download/PromptDuet.html) · [**Neon Fox desktop pet ↓**](https://github.com/kkllhhgg/PromptDuet/releases/latest/download/NeonFox.pet)

[Install and update](#install-and-update) · [Ask an AI assistant](#ask-an-ai-assistant) · [Import your history](#bring-your-own-history) · [Troubleshooting](#troubleshooting)

[![Play the PromptDuet demo, a lavender sleeve and vinyl record](docs/sleeve.png)](https://kkllhhgg.github.io/PromptDuet/)

## Pick your first track

| I want to… | Start here |
| --- | --- |
| Hear something right now | Open the [web sampler](https://kkllhhgg.github.io/PromptDuet/) and click the record. Try **Add a friend** with the demo code `PD1-DF8101124359-18`. Listen to the right channel in the first two seconds. |
| Explore the full studio | Open **PromptDuet.html** in a recent browser or double-click **PromptDuet.exe** on Windows. Try the built-in example, then select **Import history** when ready. |
| Have a fox walk across my desktop | Save **NeonFox.pet** and **PromptDuet.exe** in the same folder. Drag the pet file onto the app icon in Explorer. Click for a heart, drag to move, right-click to pause or exit. |

The sampler includes local import, drawing, duets and PNG/WAV export. Both downloads include all studio tools. Independent roaming needs Windows. The [Windows launcher](docs/desktop.md) is unsigned. You can [verify the downloads](https://github.com/kkllhhgg/PromptDuet/releases/latest/download/SHA256SUMS.txt).

**New in v1.6.1** — Look for **Tap ⭐** at the top of the sampler, offline HTML and Windows studio. It opens this repository in a new tab. Starring is up to you.

## Install and update

**Choose one starting point.** No account, API key or developer tools required. The source archives on GitHub are for developers.

### Play in your browser

1. [Open the sampler](https://kkllhhgg.github.io/PromptDuet/) and click the record. Each of the 12 bars represents two hours. Use headphones to compare the solo track with a duet.
2. [Draw your day](https://kkllhhgg.github.io/PromptDuet/#draw). Clear the canvas, draw peaks at sunrise and midnight, then listen. Move the peaks to noon and play it again. You can also tab to a bar and use the arrow keys.
3. Save your cover as a PNG and your track as a WAV. Choose **Duet code** to send your rhythm to a friend. The URL opens a fresh editor. Reloading clears your drawing.

### Windows app

1. [Download PromptDuet.exe](https://github.com/kkllhhgg/PromptDuet/releases/latest/download/PromptDuet.exe) into a folder you own. This single file includes the studio.
2. The launcher uses .NET Framework 4.x. Before opening it, run `Get-FileHash .\PromptDuet.exe -Algorithm SHA256` in PowerShell in that folder. Compare the full value with the matching line in the checksum list above. Stop if they differ. The launcher is unsigned. If your device blocks it, use the HTML version.
3. Double-click the EXE. It extracts the studio to `%LOCALAPPDATA%\PromptDuet\Studio.html` and opens it in a separate Edge or Chrome window if installed. Otherwise it uses the default HTML viewer. Double-click the EXE again to reopen.
4. Want a roaming companion? [Download NeonFox.pet](https://github.com/kkllhhgg/PromptDuet/releases/latest/download/NeonFox.pet) and drag it onto the EXE. To use your own design, export a new `.pet` from **Explore → Desk buddy** and drag that file onto the EXE instead. The pet can keep walking after the studio closes.

### Offline HTML

1. [Save PromptDuet.html](https://github.com/kkllhhgg/PromptDuet/releases/latest/download/PromptDuet.html) on Windows, macOS or Linux. Keep the `.html` extension. No extraction, server or extra assets needed.
2. In your file manager, right-click the file and choose **Open with** a current desktop browser. Click the record, then try **Explore → Desk buddy**. Both work offline. Walking outside the browser requires the Windows app.

### Update or move devices

1. In your old studio choose **Local library → Save all months** for `PromptDuet.library.json`. Export `PromptDuet.buddy.json` separately under **Save progress**. Keep the original exports for text analysis and daily detail. The library stores monthly time-slot counts only.
2. Download the new version into a fresh folder. Choose **Local library → Open a saved library**, then load the buddy save in the wardrobe. Check your months, level and outfit before retiring the old copy. A `.pet` contains a walking snapshot and pace, so it cannot restore XP.

### Ask an AI assistant

Copy this request into an assistant with access to your device. If you only want to listen, use the sampler above.

> Read https://github.com/kkllhhgg/PromptDuet/blob/main/INSTALL.md and identify my operating system. Install the latest stable PromptDuet in a new folder. On Windows choose the app and sample fox, otherwise choose the offline HTML. Verify each SHA-256 against the same release. Use only the built-in demo for checks. Leave my existing files and chat history untouched. Report the version, paths, test results and how to reopen it.

The [AI installation guide](INSTALL.md) includes the official source, PowerShell steps and checks. A chat-only assistant can walk you through them.

## Take your musician on tour

![Laser Bunny wearing a beret in the wardrobe, with a seven-stop tour card](docs/pet-en.png)

Open **Explore → Desk buddy**. Your prompt times pick a performer. Keep that character or dress any of the eight in the wardrobe. Choose a name, catchphrase, colors, outfit, scenery and walking pace.

- **Day one** — Pet, feed and play ball for 14 XP and your first tour stamp. Collect seven stamps at your own pace. Miss a day and you keep everything.
- **Day two** — One more care action takes you to Lv.4. Paint a pixel companion or import your own PNG, JPEG or WebP. Save a portrait or export a walking Windows pet.
- **Keep your progress** — Enable **Save progress → Remember on this device** or export a private save before closing. Older saves still work. The standalone pet displays a snapshot of the outfit. Return to the studio to earn XP or change its look.

[All seven levels and artwork rules](docs/guide.md#a-rooftop-gig-on-your-desk) · [Windows roaming guide](docs/desktop.md)

## What does your year sound like?

| In the full studio | What you can make |
| --- | --- |
| **Records and duets** | Turn prompt times into a stereo loop and a square cover. Compare two months, play a friend’s short code or [draw an imaginary day](https://kkllhhgg.github.io/PromptDuet/#draw). |
| **AI personas and bands** | Meet [eight original performers](docs/roles.md), earn badges and make a tour poster with a friend. Pick from 36 pairings. |
| **Year in review** | Play a short annual story, rank your own busiest hours and months, collect titles or turn a year into a two-truths-one-lie challenge. |
| **Topic galaxy** | Rotate a map of 24 keyword-based topics, replay connections month by month and save a poster. |
| **Rhythm trends** | Compare weeks, revisit monthly mixes and [update a growing JSONL log](docs/logs.md) without reimporting everything. |
| **GitHub profile** | Export a [spinning SVG record](docs/profile.md) for your profile README. |

<details>
<summary>See the band, the topic galaxy and the annual awards</summary>

![Eight illustrated performers](docs/cast.png)

![Topic connections in a sample galaxy](docs/galaxy.png)

![Annual awards and a record sleeve](docs/annual-awards.png)

</details>

## Bring your own history

1. **Find a file.** In a ChatGPT, Claude or DeepSeek export look for `conversations.json` or a ZIP containing it. For Codex and Claude Code, select a UTF-8 `.jsonl` log. Prefer a practice run? [Go from two prompts to three with synthetic snapshots](docs/logs.md).
2. **Make a record.** Click **Import history**, choose your file and check the date range and prompt count. Switch between months. Notice where the grooves peak and whether your performer changes.
3. **Find a story to share.** In either download, choose **Meet your AI persona**. Try November and December in the demo, then visit **Explore** for annual awards or a topic galaxy. Personas are playful interpretations. Rankings compare your own activity.
4. **Keep a log current.** Use **Local library → Update a JSONL log → Start from file**. Later, refresh the same growing log and review the new count before applying it. Reimport rewritten or truncated logs. [Link or forget a file](docs/desktop.md).

Choose ChatGPT, Claude or DeepSeek exports, or Codex and Claude Code logs. The importer accepts supported JSON, JSONL and ZIP layouts, up to **32 MiB** of decoded conversations. [Check formats and limitations](docs/guide.md#data-model).

Files are processed locally. No account, API key or analytics. To move from the sampler to a download, select your files again. A duet code contains 12 relative activity levels and a typo check. It can reveal your schedule. Check cards, custom pet images and exports before sharing. Keep library and buddy saves private.

## Troubleshooting

| What happened? | Try this |
| --- | --- |
| No wardrobe or annual awards | Check the address bar. If you are on github.io, open a downloaded HTML or EXE for the full studio. |
| The file opens as text or a preview | Check for an extra `.txt` extension. Save the HTML from the download link and open it in a browser outside your messaging app. |
| Playback is silent | Click the record manually, unmute the tab and check your audio output. |
| A ZIP fails to import | Extract just the conversation JSON or numbered parts. Encrypted, multi-volume and ZIP64 archives need extraction first. |
| Counts look different | Only recognized user prompts count. ChatGPT follows the current branch. Repeated files without message IDs may inflate counts. |

## Build and contribute

Open `index.html` directly, or use Node.js 22+ with no production dependencies.

```sh
npm test
npm run build
```

[Build the sampler and run browser tests](docs/guide.md#verify-and-contribute) · [Contributing](CONTRIBUTING.md) · [MIT license](LICENSE) · [Changelog](CHANGELOG.md)

Found an export we don’t recognize? [Open an issue](https://github.com/kkllhhgg/PromptDuet/issues) with a **synthetic** example. Please keep real conversations off GitHub.

Star PromptDuet to find it again. For release alerts, choose **Watch → Custom → Releases**.
