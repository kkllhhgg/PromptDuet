# PromptDuet

[![PromptDuet — Your AI, on vinyl. Open the 12-second demo](docs/sleeve.png)](https://kkllhhgg.github.io/PromptDuet/)

**[▶ Try the web sampler](https://kkllhhgg.github.io/PromptDuet/)** · [Draw a record](https://kkllhhgg.github.io/PromptDuet/#draw) · Preview [AI persona](https://kkllhhgg.github.io/PromptDuet/#persona) / [Two truths, one lie](https://kkllhhgg.github.io/PromptDuet/#challenge) / [Annual awards](https://kkllhhgg.github.io/PromptDuet/#awards)

**Hear when you talk to AI.** Each second plays two hours of your day. Click the record to hear the demo, then import your own chat history for a personal mix. No sign-up. Your files stay in your browser.

**Free full studio** · [**Download for Windows (.exe)**](https://github.com/kkllhhgg/PromptDuet/releases/latest/download/PromptDuet.exe) · [**Offline web app (.html)**](https://github.com/kkllhhgg/PromptDuet/releases/latest/download/PromptDuet.html) · [中文说明](README.zh-CN.md) · [Sample WAV](docs/duet.wav) · [Contribute](CONTRIBUTING.md)

Play, import locally, draw, duet by code and save a cover or WAV in the web sampler. For your AI persona, topic galaxy, year in review and desk buddy, open either download above. Both include the full studio. Choose your files again to use them there. The sampler never transfers them.

Star the repo to find the studio again. For release alerts, choose **Watch → Custom → Releases**.

### Raise a tiny musician · v1.6

Open **Explore → Desk buddy** in the v1.6 offline HTML or Windows build. Share a snack, try a beret and start a seven-stop tour. Reach Lv.4 to draw a companion or bring your own artwork. [Read the care and roaming guide](#a-rooftop-gig-on-your-desk).

### Draw your day · v1.5

[No export? Draw your own record.](https://kkllhhgg.github.io/PromptDuet/#draw) Start with a preset or clear the canvas. Drag across the 12 bars or tab to a bar and adjust it with the arrow keys. Taller bars represent more activity. Listen, download the cover or WAV, or copy the duet code for a friend to paste under **Add a friend**. The code reveals the shape of the drawing.

The drawing lasts until you reload. It never changes your library or awards. The link opens the editor without your drawing. To try your real history, choose **Import history** in the main studio. The Windows and offline HTML downloads also support drawing and DeepSeek imports.

![Drawing an evening mix with the Sunset preset](docs/draw-en.png)

### Can you spot the lie? · v1.3

Pick A, B or C from this demo round before opening the answer.

<img src="docs/en-question.png" width="340" alt="Three clues about the demo year. Guess which one is false.">

<details>
<summary>Reveal the answer</summary>

<img src="docs/en-answer.png" width="340" alt="The pink row is the lie. The correction appears below it.">

</details>

In either download, open **Two truths, one lie**. Pick a year with at least 12 recorded prompts. Copy the quiz or send the question PNG to friends. When they reply, reveal the correction and save the answer PNG. The quiz uses only recorded activity. Missing history can change the result. Clues can reveal habits, so check them before sharing.

### My annual awards · v1.2

Open **My annual awards** and pick a year. Which month took the stage? Compare your own prompt counts by month, two-hour slot or day. Ties share a rank (1, 1, 3). Missing months are omitted. Daily charts need daily totals.

Choose an unlocked title to see why it fits. The ten designs include **Midnight DJ** and **Neon Headliner**. With fewer than 12 prompts you get a starter title. Save the 1080 × 1350 cover or copy a band invitation. Titles can hint at habits. Counts stay off the cover unless you opt in, and invitations omit counts and prompt text. Demo results are marked.

![Annual awards and the fox record sleeve, demo](docs/annual-awards.png)

### Windows desktop

Download and double-click `PromptDuet.exe`. The launcher is unsigned. The launcher opens the embedded studio in Edge or Chrome app mode with a separate profile. No server, account or runtime installation on a typical Windows 10/11 PC. The portable HTML remains available. [Desktop guide and local builds](docs/desktop.md).

### Your first 12 seconds in the full studio

1. Open PromptDuet and click the record or **Play demo**. The two colors represent your part and a second voice. Try **Solo** to hear the difference.
2. Select **Import history** to choose your export or open a saved library. The record changes with the selected period. **Cover PNG** saves the full square artwork.
3. Use **Explore** (the four shapes on mobile) to find the annual film, topic galaxy, desk buddy, monthly mix, trends and profile card.

## A rooftop gig on your desk

![Laser Bunny in the wardrobe with a tour stamp](docs/pet-en.png)

Open **Explore → Desk buddy** in the v1.6 full studio, or append `#buddy` to the local HTML address. By default, your activity period selects a performer. Pick any of the eight in the wardrobe without changing your AI persona. Set a name, catchphrase, fur, expression, outfit, hat, scenery and pace. **Surprise outfit** mixes unlocked items.

- **Day one.** Opt into **Save progress → Remember on this device** or export a save before leaving. Tap your buddy to pet it, or tap the scenery to call it over. Pet, feed and play ball for 14 XP and a tour stamp. Each tour has seven stops. Skipping days costs nothing.
- **Rewards.** Each local day brings 5 XP for a first interaction, 3 each for petting, feeding and fetch, and 4 plus one star for the first four-note Daily echo win. The maximum is 18 XP per day. All eight characters share progress, including demo play. Quiet mode pauses movement and mutes sound.
- **Unlocks.** Gain outfits and expressions at 8 XP, colors and scenery at 14, custom art at 22, crown and aurora at 42, velvet at 84 and halo at 168. Do all three care actions on day one and one on day two for Lv.4.
- **Studio.** Paint on a 16 × 16 grid or open a PNG, JPEG or WebP up to 5 MiB. Transparent backgrounds work best. Choose **Wear art** to replace your one custom design with a 128 × 128 pixel copy. Keep the original artwork. Hats and outfits layer on top while custom eyes and colors stay intact. Unapplied drafts are temporary.
- **Privacy.** Portraits include level, appearance, nickname and catchphrase. Private saves also contain settings, daily actions, tour progress, stars and last visit and win dates. Earlier saves still load. Confirm before replacing progress. Export `PromptDuet.buddy.json` before moving the app. Uncheck device storage to erase the browser copy.
- **Desktop.** Keep the studio open for **Mini window**. For [independent roaming on Windows](docs/desktop.md), choose **Windows pet**, then drop the .pet file onto the v1.6 PromptDuet.exe icon. Right-click to pause or exit. Return to the studio to earn XP or export another look.

## Spin a record on your GitHub profile

![Demo vinyl card for Neon Fox](docs/fm.svg)

Select your own data and period, then **GitHub profile card**. Choose a sleeve and save **PromptDuet.fm.svg**. Place it beside your profile README.md and paste **Copy Markdown** there. Click **Invite a surprise role** first to add a band challenge. Visitors can click the card to find their own role.

The disc spins where SVG animation is supported. The waveform is decorative. Time bands are off by default. [Refresh the image locally and review privacy settings](docs/profile.md).

## Find your bandmate

1. Open the download and choose **Meet your AI persona**. Try the demo first. Switch between November and December to see two different performers.
2. Check **Badges** to see which of eight milestones you earned. Revisit the first qualifying month or pin one earned badge to your solo pass.
3. Save the PNG and **Copy invite**. Ask a friend for their character name. Under **Form a band**, pick that role to make your joint poster. Two matching roles work too. Eight performers make 36 bands.

![The eight original performers](docs/cast.png)

Roles are playful descriptions of when you prompt. They can hint at your routine. Exact counts, dates, time bins, text and PD1 codes stay off these passes. An optional badge can reveal a milestone. A tour poster shows the two characters you chose, with no solo badge. **Share** appears where the browser offers file sharing. Nothing is posted automatically.

The collection is rebuilt from the open import and disappears on reload. [See character rules and achievements](docs/roles.md). No account, API key or persistent profile.

### Compare monthly mixes

Choose **Monthly mix**. The report opens on the studio month or the latest recorded month of the selected period. The two bars per slot show counts on the same scale. Change is the difference in recorded totals. Overlap compares relative activity, so two months with very different totals can sound alike. If the previous calendar month is missing, the report shows just one month.

**Compare in studio** loads the selected pair for playback. Closing the report preserves the studio selection. **Save monthly mix** exports the displayed 1080 × 1350 PNG. Review its dates, counts and time patterns before sharing. Partial imports can skew comparisons.

### Explore weeks and trends

In the local build, open **Rhythm trends** under **Explore**. Weeks run Monday through Sunday in the original device time zone. Compare with the preceding calendar week, switch to a rolling 12-month window, or expand the table for exact counts. Missing dates are gaps. A partial export may cover only part of a week. Demo days are synthetic.

### Keep your collection locally

Open **Local library** in the footer after importing your own records. **Save all months** downloads `PromptDuet.library.json`, even if you are listening to just one month. The file contains month labels and 12 counts per month in the original local time slots. It omits messages, IDs, selected filters and friend codes. Keep it private. It is unencrypted and reveals activity patterns.

For weekly reports after a reload, explicitly include daily totals when saving. This adds exact calendar dates and daily counts to your private file. The default and older monthly files support monthly trends only. To recover weekly detail from a monthly file, import the original conversation export again.

Next time, choose **Local library → Open a saved library**. Check the date range and total, then confirm replacement. This replaces the current session without adding duplicate counts. Roles and badges are calculated again. Clearing the session leaves the downloaded file on your device. The app never saves a library automatically.

### Add a new month

After loading your own data, use **Import history → Add missing months** with a chat export. Review the new months and the number skipped before confirming. Existing months are kept in full, even if the incoming files cover more days in the same month. To refresh a partial month, replace the session with a complete export. The library does not retain message IDs for cross-import deduplication.

Use files from the same time zone. Adding to a monthly-only library keeps it monthly only. Save again to keep changes. The import counters describe the latest selection.

## Update the current month from one log

1. Open **Local library → Update a JSONL log → Start from file**. Choose a UTF-8 Codex or Claude Code log up to 32 MiB and confirm replacement. Save any previous studio data first.
2. After new messages arrive, choose **Refresh same log** and select the full file again. Check the added count and total before applying. Closing discards the preview.
3. Choose **Link a log → Link for this session** where available. After confirmation, reopen the log panel to enable checks every 15 seconds while the studio is open. Review and apply changes manually. **Unlink** stops checks and keeps the counts.

Each refresh reads the whole file to verify the previous bytes and parses only the appended lines. A rewritten log or a time zone change requires a fresh start. Retry an unfinished line after writing completes. IDs are deduplicated across updates. A repeated event without an ID on a new line still counts.

Reloading or switching datasets stops monitoring. **Remember this file on device** stores a file reference in the browser profile. **Reopen saved log** reads it afresh on request. **Forget saved file** removes the saved reference separately from unlinking. Try the two synthetic files in [the walkthrough](docs/logs.md).

## Explore your topic galaxy

![Synthetic topic galaxy showing connections to AI](docs/galaxy.png)

Choose **Topic galaxy** to explore a synthetic year. Drag or use the arrow keys to rotate. Pick a star to see how often its topic appeared alongside others. Press Play to accumulate months with recorded prompts.

**Analyze chat files…** reads a separate selection locally. The galaxy uses fixed English and Chinese keywords for 24 topics. Each prompt counts at most once per topic and once per pair. Ambiguous words can give false matches. The studio summary cannot reconstruct a galaxy. Closing the viewer clears its data.

Save a 1080 × 1350 PNG at the selected month. Topic names are off by default. The pattern can still suggest your interests. Check the image before sharing.

## Play your year

![PromptDuet annual story with a record drawn from synthetic activity](docs/story.png)

Open the download in a recent browser and choose **Year in review → Play story**. Try the built-in demo first. No account, setup or chat export required.

| Time | What you hear |
| --- | --- |
| 0:00–0:12 | One day made from a year of prompts. Each two-hour window gets one second. The clock appears halfway through. |
| 0:12–0:24 | A second per calendar month. Months without records add no melody note. The backing track continues. |
| 0:24–0:36 | Your earliest and latest recorded months play together. With only one month, the story ends at 0:24. |

Choose a year, swipe horizontally or use the arrow keys. You can also read at your own pace without sound. Switching years stops the music. The player respects reduced motion.

Save **Card** for the current chapter (1080 × 1920 PNG), **WAV** for the whole score or **Poster** for an annual summary. These use only your own selected year, even in friend mode. Review exported files before sharing. They can reveal counts and timing patterns. A gap in the export does not prove you were inactive.

## Roadmap

| Version | What you can do |
| --- | --- |
| **v0.1 · Available** | Hear your AI activity, trade duet codes and save an annual poster. |
| **v0.2 · Available** | Play your year as an animated story with a personal soundtrack and vertical cards. |
| **v0.3 · Available** | Meet your persona, collect badges and design a two-artist tour poster. |
| **v0.4 · Available** | Keep local summaries and compare weekly and monthly rhythms. |
| **v0.5 · Available** | Explore a topic galaxy, replay its growth and export a poster. |
| **v0.6 · Available** | Give your GitHub profile a spinning record and invite a bandmate. |
| **v0.7 · Available** | Adopt a desk buddy and play the daily echo. |
| **v0.8 · Available** | Preview same-month additions to a selected JSONL log. |
| **v0.9 · Available** | Spin your mix and explore six illustrated destinations. |
| **v1.0 · Available** | Windows app window, optional live checks and a remembered log. |
| **v1.1 · Available** | See what changed before applying a log update and keep the active mix. |
| **v1.2 · Available** | Explore personal annual charts and share illustrated music titles. |
| **v1.3 · Available** | Challenge friends with two truths and one lie about your AI activity. |
| **v1.4 · Live web** | Play in the browser and link friends directly to a demo. |
| **v1.5 · Available** | Draw a record from scratch or import DeepSeek conversation trees. |
| **v1.6 · Local preview** | Pet care, custom characters, seven-stop tours and Windows roaming. |

Plans may change. [Tell us which feature you would come back for](https://github.com/kkllhhgg/PromptDuet/issues) without posting private data.

## Make a 12-second studio mix

![Synthetic data showing two melodies over 12 time slots](docs/studio.png)

Save the HTML file and open it in a recent browser. Press **Play**, switch to **Solo**, then try **Previous month**. The initial track is synthetic. You can try every export without using your own files. No account, server or installation is needed.

From a source checkout, open `index.html` directly or run `node build.cjs` with Node 22+ to create `dist/PromptDuet.html` and `dist/SHA256SUMS.txt`. To verify a release, compare the SHA-256 digest of the downloaded HTML with the checksum on the [release page](https://github.com/kkllhhgg/PromptDuet/releases/latest).

1. Choose **Import history** and select a ZIP export, JSON or JSONL files. The combined limit is 32 MiB of decoded conversation data. Only select each record once.
2. Choose all dates, a year, or a month. Previous month requires both consecutive calendar months to be present. Review the counts and partial-import indicators. The local time zone of the device is used for all dates.
3. **Get my code** copies your relative distribution. A friend can paste it into **Add a friend**. Swap the codes to hear the other arrangement. The overlap is symmetric, the parts are different.
4. Export a 1350 × 1350 PNG or a 24 kHz stereo WAV loop. Reset clears the imported summary from the UI.
5. Open **Year in review → Poster** to save a 1080 × 1440 summary. A dash marks a month without records.

### Data model

| Example source | Accepted shape | Limits |
|---|---|---|
| ChatGPT | JSON array with `mapping`, `current_node`, user messages with Unix `create_time` | Counts visible branch only |
| DeepSeek | ZIP or JSON with a conversation ID and a message tree in `conversations.json` | Counts each node with nonempty REQUEST text once across all branches using its inserted_at time. Ignores replies, reasoning and attachments. Tested on synthetic examples. |
| Claude | JSON conversations with `chat_messages`, `sender: human` and `created_at` | No inferred branch selection |
| Codex | JSONL `event_msg` with `payload.type=user_message` and ISO timestamp | Ignores alternate response items |
| Claude Code | JSONL `user` with user text and timestamp | Skips tool results, sidechains, compact summaries and meta flags |

ZIP import reads only `conversations.json` and numbered parts like `conversations-001.json` or `conversations_2.json`, even inside folders. Attachments are skipped. Standard stored and DEFLATE archives with up to 512 conversation parts are supported. For encrypted, multi-volume or ZIP64 archives, extract the JSON first. A browser without raw DEFLATE support also needs extracted JSON.

These are format adapters tested on synthetic examples, with no official integration. Unrecognized formats and events can be ignored. IDs are deduplicated where available. Repeated files without IDs can inflate counts. The app never scans your computer. Selected conversations are read into browser memory, including any text they contain. The log updater keeps counters, a file digest, available message IDs and an optional file handle in memory for this session. Saved library files contain only time-based counts. No analytics or remote fonts.

### What the numbers mean

Two local hours become one second of audio. Each track has 12 counts, scaled independently to a peak of 15 and rounded. Higher values raise pitch and intensity. The second melody enters a quarter second later. Sustained chords, percussion and bass connect the notes. Cover curves are generated from the same bins. **Overlap** is the sum of pairwise minima of the two normalized distributions, rounded as a percentage. It measures similar hours, never productivity or actual simultaneous activity. Low counts can round to zero.

A `PD1` code contains 12 hex digits of relative activity and a two-digit typo check. It contains no names, messages, exact dates or totals. A recipient can read your rough schedule. It is not encrypted. The audio and artwork also reflect timing. Share only with people you trust.

## Verify and contribute

Run `npm test` and `node build.cjs`. Optional browser tests require Playwright and Chromium. Install with `npm install --no-save playwright` and `npx playwright install chromium` or point `CHROME_PATH` to a local Chrome executable. Run `node browser.cjs`. Test outputs live in `artifacts/`.

Run `node pages.cjs` to build the web sampler separately. Open `dist/pages/index.html` to try it. Run `node test/pages-browser.cjs` for bilingual browser checks covering previews, links and local exports.

The parsing and exchange format live in `core.js`. `sound.js` renders PCM, `cover.js` draws the sleeve, and `app.js` connects the controls. Useful first contributions include synthetic format fixtures, more accessible playback controls and original instrument presets. Never attach personal chat logs. Please describe the expected result and how you verified it. AI-assisted prototype, MIT license.
