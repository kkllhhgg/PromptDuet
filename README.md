# PromptDuet

**Turn your AI chats into a 12-second record.** Each second plays two hours of your day. Draw a rhythm, listen to a friend’s part, or meet the little musician who keeps your hours.

[**▶ Play the demo**](https://kkllhhgg.github.io/PromptDuet/) · [Draw a record](https://kkllhhgg.github.io/PromptDuet/#draw) · [中文说明](README.zh-CN.md) · [Studio guide](docs/guide.md) · [Release notes](https://github.com/kkllhhgg/PromptDuet/releases/latest)

[**Windows app ↓**](https://github.com/kkllhhgg/PromptDuet/releases/latest/download/PromptDuet.exe) · [**Offline HTML ↓**](https://github.com/kkllhhgg/PromptDuet/releases/latest/download/PromptDuet.html) · [**Neon Fox desktop pet ↓**](https://github.com/kkllhhgg/PromptDuet/releases/latest/download/NeonFox.pet)

[![Play the PromptDuet demo, a lavender sleeve and vinyl record](docs/sleeve.png)](https://kkllhhgg.github.io/PromptDuet/)

## Pick your first track

| I want to… | Start here |
| --- | --- |
| Hear something right now | Open the [web sampler](https://kkllhhgg.github.io/PromptDuet/) and click the record. Try **Add a friend** with the demo code `PD1-DF8101124359-18`. Listen to the right channel in the first two seconds. |
| Explore the full studio | Open **PromptDuet.html** in a recent browser or double-click **PromptDuet.exe** on Windows. Try the built-in example, then select **Import history** when ready. |
| Have a fox walk across my desktop | Save **NeonFox.pet** and **PromptDuet.exe** in the same folder. Drag the pet file onto the app icon in Explorer. Click for a heart, drag to move, right-click to pause or exit. |

The sampler includes local import, drawing, duets and PNG/WAV export. Both downloads include all studio tools. Independent roaming needs Windows. The [Windows launcher](docs/desktop.md) is unsigned. You can [verify the downloads](https://github.com/kkllhhgg/PromptDuet/releases/latest/download/SHA256SUMS.txt).

## New in v1.6 · Take your musician on tour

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

Choose ChatGPT, Claude or DeepSeek exports, or Codex and Claude Code logs. The importer accepts supported JSON, JSONL and ZIP layouts, up to **32 MiB** of decoded conversations. [Check formats and limitations](docs/guide.md#data-model).

Files are processed locally. No account, API key or analytics. To move from the sampler to a download, select your files again. A duet code contains 12 relative activity levels and a typo check. It can reveal your schedule. Check cards, custom pet images and exports before sharing. Keep library and buddy saves private.

## Build and contribute

Open `index.html` directly, or use Node.js 22+ with no production dependencies.

```sh
npm test
npm run build
```

[Build the sampler and run browser tests](docs/guide.md#verify-and-contribute) · [Contributing](CONTRIBUTING.md) · [MIT license](LICENSE) · [Changelog](CHANGELOG.md)

Found an export we don’t recognize? [Open an issue](https://github.com/kkllhhgg/PromptDuet/issues) with a **synthetic** example. Please keep real conversations off GitHub.

Star PromptDuet to find it again. For release alerts, choose **Watch → Custom → Releases**.
