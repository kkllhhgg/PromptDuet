# PromptDuet

**Turn the hours you talk to AI into a 12-second duet.** Play your own track, hear how it changed since last month, or exchange compact activity codes with a friend.

[**Download PromptDuet.html**](https://github.com/kkllhhgg/PromptDuet/releases/latest/download/PromptDuet.html) · [中文说明](README.zh-CN.md) · [Sample WAV](docs/duet.wav) · [Contribute](CONTRIBUTING.md)

![Synthetic data showing two melodies over 12 time slots](docs/studio.png)

## Roadmap

| Version | What you can do |
| --- | --- |
| **v0.1 · Available** | Hear your AI activity, trade duet codes and save an annual poster. |
| **v0.2 · Next** | Play your year as an animated story with a soundtrack composed from your own hours. |
| v0.3 | Collect playful personas and milestones based on when you chat. |
| v0.4 | Keep a local history and compare your rhythms week to week and month to month. |
| v0.5 | Explore a 3D map of recurring topics with optional local text analysis. |
| v0.6 | Put a shareable activity card on your GitHub profile and choose which details to show. |
| v0.7 | Grow a desktop companion that changes with your rhythms. |
| v1.0 | Bring the studio to a desktop app with incremental imports from sources you select. |

Plans may change. [Tell us which feature you would come back for](https://github.com/kkllhhgg/PromptDuet/issues) without posting private data. Star the repo to bookmark it or choose **Watch → Custom → Releases** for [new versions](https://github.com/kkllhhgg/PromptDuet/releases).

## Play locally

Save the HTML file and open it in a recent browser. Press **Play**, switch to **Solo**, then try **Previous month**. The initial track is synthetic. You can try every export without using your own files. No account, server or installation is needed.

From a source checkout, open `index.html` directly or run `node build.cjs` with Node 22+ to create `dist/PromptDuet.html` and `dist/SHA256SUMS.txt`. To verify a release, compare the SHA-256 digest of the downloaded HTML with the checksum on the [release page](https://github.com/kkllhhgg/PromptDuet/releases/latest).

1. Choose **Import history** and select a ZIP export, JSON or JSONL files. The combined limit is 32 MiB of decoded conversation data. Only select each record once.
2. Choose all dates, a year, or a month. Previous month requires both consecutive calendar months to be present. Review the counts and partial-import indicators. The local time zone of the device is used for all dates.
3. **Get my code** copies your relative distribution. A friend can paste it into **Add a friend**. Swap the codes to hear the other arrangement. The overlap is symmetric, the parts are different.
4. Export a 1350 × 1350 PNG or a 24 kHz stereo WAV loop. Reset clears the imported summary from the UI.
5. Open **Year in review** to save a 1080 × 1440 poster. Select the calendar year before exporting. Only your imported messages contribute, including in duet mode. A dash means no recorded activity in the available data. Check your counts and peak hours before sharing.

### Data model

| Example source | Accepted shape | Limits |
|---|---|---|
| ChatGPT | JSON array with `mapping`, `current_node`, user messages with Unix `create_time` | Counts visible branch only |
| Claude | JSON conversations with `chat_messages`, `sender: human` and `created_at` | No inferred branch selection |
| Codex | JSONL `event_msg` with `payload.type=user_message` and ISO timestamp | Ignores alternate response items |
| Claude Code | JSONL `user` with user text and timestamp | Skips tool results, sidechains, compact summaries and meta flags |

ZIP import reads only `conversations.json` and numbered parts like `conversations-001.json` or `conversations_2.json`, even inside folders. Attachments are skipped. Standard stored and DEFLATE archives with up to 512 conversation parts are supported. For encrypted, multi-volume or ZIP64 archives, extract the JSON first. A browser without raw DEFLATE support also needs extracted JSON.

These are format adapters tested on synthetic examples, with no official integration. Unrecognized formats and events can be ignored. IDs are deduplicated where available. Repeated files without IDs can inflate counts. The app never scans your computer. Selected conversations are read into browser memory, including any text they contain. Only time buckets and import counters are used by the studio after parsing. No analytics or remote fonts.

### What the numbers mean

Two local hours become one second of audio. Each track has 12 counts, scaled independently to a peak of 15 and rounded. Higher values raise pitch and intensity. The second melody enters a quarter second later. Sustained chords, percussion and bass connect the notes. Cover curves are generated from the same bins. **Overlap** is the sum of pairwise minima of the two normalized distributions, rounded as a percentage. It measures similar hours, never productivity or actual simultaneous activity. Low counts can round to zero.

A `PD1` code contains 12 hex digits of relative activity and a two-digit typo check. It contains no names, messages, exact dates or totals. A recipient can read your rough schedule. It is not encrypted. The audio and artwork also reflect timing. Share only with people you trust.

## Verify and contribute

Run `npm test` and `node build.cjs`. Optional browser tests require Playwright and Chromium. Install with `npm install --no-save playwright` and `npx playwright install chromium` or point `CHROME_PATH` to a local Chrome executable. Run `node browser.cjs`. Test outputs live in `artifacts/`.

The parsing and exchange format live in `core.js`. `sound.js` renders PCM, `cover.js` draws the sleeve, and `app.js` connects the controls. Useful first contributions include synthetic format fixtures, more accessible playback controls and original instrument presets. Never attach personal chat logs. Please describe the expected result and how you verified it. AI-assisted prototype, MIT license.
