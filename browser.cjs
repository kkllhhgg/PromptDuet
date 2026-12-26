const { chromium } = require('playwright')
const zip = require('./test/zip-fixture.cjs')
const assert = require('node:assert/strict'),
  fs = require('node:fs'),
  path = require('node:path')
const { pathToFileURL } = require('node:url')
require('./build.cjs')
fs.mkdirSync('artifacts', { recursive: true })
async function inspect() {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH,
    downloadsPath: path.resolve('artifacts'),
  })
  try {
    const p = await browser.newPage({ locale: 'en-US', viewport: { width: 1440, height: 900 } })
    p.setDefaultTimeout(30000)
    const errors = []
    p.on('pageerror', (e) => errors.push(e.stack || String(e)))
    p.on('request', (r) => {
      if (/^https?:/.test(r.url())) errors.push(r.url())
    })
    await p.goto(pathToFileURL('dist/PromptDuet.html').href)
    await p.screenshot({ path: 'artifacts/studio.png', fullPage: true })
    await require('./test/desk-browser.cjs')(p)
    await require('./test/entry-browser.cjs')(p)
    await require('./test/press-browser.cjs')(p)
    await require('./test/award-browser.cjs')(p)
    await require('./test/bluff-browser.cjs')(p)
    await require('./test/pass-browser.cjs')(p)
    await require('./test/month-browser.cjs')(p)
    await require('./test/atlas-browser.cjs')(p)
    await require('./test/fm-browser.cjs')(p)
    await require('./test/buddy-browser.cjs')(p)
    await require('./test/log-browser.cjs')(p)
    await require('./test/sources-browser.cjs')(p)
    await require('./test/trends-browser.cjs')(p)
    await p.click('#review')
    assert.equal(await p.innerText('#value'), '5,882')
    assert.ok(await p.textContent('#trackTitle'))
    assert.ok(await p.textContent('#story #track'))
    await p.screenshot({ path: 'artifacts/story.png', animations: 'disabled' })
    for (const [width, height] of [
      [320, 568],
      [1280, 720],
    ]) {
      await p.setViewportSize({ width, height })
      for (let i = 0; i < 4; i++) {
        const bounds = await p
          .locator('#story')
          .evaluate((el) => [el.scrollWidth - el.clientWidth, el.scrollHeight - el.clientHeight])
        assert.deepEqual(bounds, [0, 0], width + 'px chapter ' + i)
        await p.locator('#forward').evaluate((el) => el.click())
      }
    }
    await p.setViewportSize({ width: 1440, height: 900 })
    const exportCard = async (name, id) => {
      const event = p.waitForEvent('download')
      await p.click('#storyCard')
      const dl = await event
      assert.equal(dl.suggestedFilename(), 'PromptDuet.2026.' + id + '.png')
      const dest = 'artifacts/' + name + '.png'
      await dl.saveAs(dest)
      const bytes = fs.readFileSync(dest)
      assert.equal(bytes.readUInt32BE(16), 1080)
      assert.equal(bytes.readUInt32BE(20), 1920)
    }
    const scoreDownload = p.waitForEvent('download')
    await p.click('#storyWav')
    const suite = await scoreDownload
    assert.equal(suite.suggestedFilename(), 'PromptDuet.2026.story.wav')
    await suite.saveAs('artifacts/annual.wav')
    assert.equal(fs.statSync('artifacts/annual.wav').size, 44 + 36 * 24000 * 4)
    assert.ok(await p.locator('#score').evaluate((a) => a.paused && !a.hasAttribute('src')))
    for (const id of ['clock', 'months', 'duet']) {
      await p.click('#forward')
      assert.equal(await p.getAttribute('#story', 'data-scene'), id)
      await p.screenshot({ path: 'artifacts/' + id + '-scene.png', animations: 'disabled' })
    }
    await p.click('#forward')
    assert.equal(await p.innerText('#value'), '5,882')
    await p.keyboard.press('ArrowRight')
    await exportCard('clock-card', 'clock')
    assert.equal(await p.innerText('#value'), '20:00–22:00')
    await p.keyboard.press('ArrowLeft')
    await p.keyboard.press('ArrowLeft')
    assert.equal(await p.innerText('#value'), '5,882')
    await p.click('#storyPlay')
    await p.waitForFunction(() => document.querySelector('#score').currentTime > 0.1)
    assert.equal(await p.locator('#score').evaluate((a) => a.duration), 36)
    await p.locator('#score').evaluate((a) => (a.currentTime = 5.92))
    await p.waitForSelector('#story[data-scene="clock"]')
    await p.click('#storyPlay')
    assert.ok(await p.locator('#score').evaluate((a) => a.paused))
    await p.click('#forward')
    assert.equal(await p.locator('#score').evaluate((a) => a.currentTime), 12)
    assert.ok(
      await p
        .locator('#needle')
        .evaluate((c) => c.getContext('2d').getImageData(65, 898, 1, 1).data[3]),
    )
    await p.click('#storyPlay')
    await p.click('#toPoster')
    assert.ok(await p.locator('#score').evaluate((a) => a.paused))
    assert.match(
      await p.getAttribute('#poster', 'aria-label'),
      /2026, 5,882 prompts, 12 active months/,
    )
    const posterDownload = p.waitForEvent('download')
    await p.click('#yearSave')
    await (await posterDownload).saveAs('artifacts/year.png')
    const png = fs.readFileSync('artifacts/year.png')
    assert.equal(png.readUInt32BE(16), 1080)
    assert.equal(png.readUInt32BE(20), 1440)
    await p.click('#yearClose')
    await p.click('#storyClose')
    await p.waitForFunction(() => !document.querySelector('#score').hasAttribute('src'))
    await p.click('#play')
    await p.waitForFunction(() => document.querySelector('#music').currentTime > 0.2)
    await p.click('#play')
    for (const type of ['wav', 'png']) {
      const dl = p.waitForEvent('download')
      await p.click('#' + type)
      const file = 'artifacts/duet.' + type
      await (await dl).saveAs(file)
      console.log('Saved', file)
      const data = fs.readFileSync(file)
      if (type === 'png') assert.equal(data.readUInt32BE(16), 1350)
      else assert.equal(data.length, 1152044)
    }
    await p.click('#lang')
    await p.screenshot({ path: 'artifacts/chinese.png', fullPage: true })
    await p.setViewportSize({ width: 390, height: 844 })
    await p.screenshot({ path: 'artifacts/mobile.png', fullPage: true })
    await p.click('#review')
    await p.screenshot({ path: 'artifacts/story-mobile.png', animations: 'disabled' })
    await exportCard('intro-card', 'intro')
    const swipe = async (x, y) => {
      const touch = { pointerType: 'touch', pointerId: 5, isPrimary: true }
      await p.dispatchEvent('#stage', 'pointerdown', { ...touch, clientX: 200, clientY: 150 })
      await p.dispatchEvent('#stage', 'pointerup', { ...touch, clientX: x, clientY: y })
    }
    await swipe(130, 350)
    assert.equal(await p.innerText('#value'), '5,882')
    await swipe(90, 155)
    assert.equal(await p.innerText('#value'), '20:00–22:00')
    await swipe(320, 144)
    assert.equal(await p.innerText('#value'), '5,882')
    await p.click('#toPoster')
    await p.screenshot({ path: 'artifacts/annual-mobile.png' })
    await p.click('#yearClose')
    await p.click('#storyClose')
    assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    await p.click('#share')
    const code = await p.inputValue('#code')
    await p.click('#close')
    await p.click('#duet')
    await p.fill('#code', 'oops')
    await p.click('#ok')
    assert.ok(await p.innerText('#feedback'))
    await p.fill('#code', code)
    await p.click('#ok')
    assert.equal(await p.innerText('#overlap'), '100%')
    await p.click('#past')
    assert.notEqual(await p.innerText('#overlap'), '100%')
    await p.click('#import')
    const upload = (str) =>
      p.setInputFiles('#files', {
        name: 'sample.jsonl',
        mimeType: 'text/plain',
        buffer: Buffer.from(str),
      })
    await upload('bad input')
    await p.waitForFunction(() =>
      document.querySelector('#feedback').textContent.includes('未识别'),
    )
    await upload(
      JSON.stringify({
        type: 'event_msg',
        timestamp: '2026-10-05T02:00:00Z',
        payload: { type: 'user_message', message: 'sensitive phrase' },
      }),
    )
    await p.waitForFunction(() => document.querySelector('#total').textContent === '1')
    assert.ok(!(await p.content()).includes('sensitive phrase'))
    await p.click('#meet')
    assert.equal(await p.innerText('#artistName'), '初音蛋')
    assert.equal(await p.locator('#historyPanel').isVisible(), false)
    assert.ok(!(await p.content()).includes('sensitive phrase'))
    await p.click('#passClose')
    const part = (id) => ({
      name: 'history/conversations-' + id + '.json',
      text: JSON.stringify([
        {
          current_node: id,
          mapping: {
            [id]: { message: { id, author: { role: 'user' }, create_time: 1780000000 } },
          },
        },
      ]),
    })
    const chooseZip = (rows) =>
      p.setInputFiles('#files', {
        name: 'example.zip',
        mimeType: 'application/zip',
        buffer: zip(rows),
      })
    await p.click('#import')
    await chooseZip([part('1'), { ...part('2'), corrupt: true }])
    await p.waitForFunction(() => document.querySelector('#feedback').textContent.includes('损坏'))
    assert.equal(await p.innerText('#total'), '1')
    await chooseZip([part('1'), part('2'), { ...part('3'), name: 'other.json' }])
    await p.waitForFunction(() => document.querySelector('#total').textContent === '2')
    await p.click('#review')
    assert.equal(await p.locator('#storyProgress i').count(), 3)
    await p.click('#forward')
    await p.click('#storyPlay')
    await p.waitForFunction(() => document.querySelector('#score').currentTime > 6)
    assert.equal(await p.locator('#score').evaluate((a) => a.duration), 24)
    await p.click('#toPoster')
    assert.match(await p.getAttribute('#poster', 'aria-label'), /共 2 次提问/)
    await p.click('#yearClose')
    await p.click('#storyClose')
    await p.emulateMedia({ reducedMotion: 'reduce' })
    await p.click('#import')
    const eventAt = (year) =>
      JSON.stringify({
        type: 'event_msg',
        timestamp: year + '-06-15T12:00:00Z',
        payload: { type: 'user_message', message: 'test' },
      })
    await upload([eventAt(2024), eventAt(2025), eventAt(2025)].join('\n'))
    await p.waitForFunction(() => document.querySelector('#total').textContent === '3')
    await p.click('#review')
    assert.equal(await p.inputValue('#storyYear'), '2025')
    assert.equal(await p.innerText('#value'), '2')
    await p.click('#forward')
    await p.selectOption('#storyYear', '2024')
    assert.equal(await p.innerText('#value'), '1')
    assert.equal(
      await p.locator('#stage').evaluate((el) => el.getAnimations({ subtree: true }).length),
      0,
    )
    await p.keyboard.press('Escape')
    await p.waitForFunction(() => !document.querySelector('#value').textContent)
    await p.selectOption('#period', '2024-06')
    await p.click('#review')
    assert.equal(await p.inputValue('#storyYear'), '2024')
    await p.click('#storyClose')
    await p.click('#libraryOpen')
    const summary = p.waitForEvent('download')
    await p.click('#librarySave')
    const file = await summary
    assert.equal(file.suggestedFilename(), 'PromptDuet.library.json')
    await file.saveAs('artifacts/library.json')
    const saved = fs.readFileSync('artifacts/library.json', 'utf8')
    assert.equal(JSON.parse(saved).months.length, 2)
    assert.doesNotMatch(saved, /message|test|sensitive phrase/)
    assert.ok(!JSON.parse(saved).days)
    await p.check('#includeDays')
    const detailed = p.waitForEvent('download')
    await p.click('#librarySave')
    await (await detailed).saveAs('artifacts/detailed.json')
    await p.click('#libraryClose')
    await p.click('#demo')
    await p.click('#libraryOpen')
    assert.ok(await p.isHidden('#librarySave'))
    await p.setInputFiles('#libraryFile', 'artifacts/library.json')
    await p.waitForSelector('#libraryRestore:visible')
    assert.match(await p.innerText('#libraryPreview'), /3 次提问/)
    assert.equal(await p.innerText('#total'), '716')
    await p.screenshot({ path: 'artifacts/library-mobile.png' })
    await p.setInputFiles('#libraryFile', {
      name: 'bad.json',
      mimeType: 'application/json',
      buffer: Buffer.from('{}'),
    })
    await p.waitForFunction(() =>
      document.querySelector('#libraryPreview').textContent.includes('无法打开'),
    )
    assert.ok(await p.isHidden('#libraryRestore'))
    await p.keyboard.press('Escape')
    assert.equal(await p.innerText('#total'), '716')
    await p.click('#lang')
    await p.setViewportSize({ width: 1280, height: 800 })
    await p.click('#libraryOpen')
    await p.setInputFiles('#libraryFile', 'artifacts/library.json')
    await p.waitForSelector('#libraryRestore:visible')
    await p.screenshot({ path: 'artifacts/library.png' })
    await p.click('#libraryRestore')
    assert.equal(await p.innerText('#total'), '3')
    assert.equal(await p.inputValue('#period'), '')
    assert.match(await p.innerText('#note'), /Original time slots/)
    await p.click('#trendsOpen')
    assert.ok(await p.isDisabled('#weekTab'))
    assert.equal(await p.locator('#trendTable tr').count(), 12)
    await p.click('#trendClose')
    await p.click('#meet')
    assert.equal(await p.locator('#castMonths button').count(), 2)
    assert.ok(
      await p.locator('#badgeTiles [value="tour"]').evaluate((el) => el.dataset.earned === 'true'),
    )
    await p.click('#passClose')
    await p.click('#libraryOpen')
    await p.setInputFiles('#libraryFile', 'artifacts/detailed.json')
    await p.click('#libraryRestore')
    await p.click('#trendsOpen')
    assert.ok(await p.isEnabled('#weekTab'))
    assert.equal(await p.innerText('#trendTotal'), '2')
    await p.click('#trendClose')
    const addSelection = async () => {
      await p.click('#import')
      const choose = p.waitForEvent('filechooser')
      await p.click('#appendFiles')
      await (
        await choose
      ).setFiles({
        name: 'extension.jsonl',
        mimeType: 'text/plain',
        buffer: Buffer.from([eventAt(2025), eventAt(2026)].join('\n')),
      })
    }
    await addSelection()
    await p.waitForFunction(() =>
      document.querySelector('#feedback').textContent.includes('2026-06'),
    )
    assert.equal(await p.innerText('#total'), '3')
    await p.screenshot({ path: 'artifacts/incremental.png' })
    await p.keyboard.press('Escape')
    assert.equal(await p.innerText('#total'), '3')
    await addSelection()
    await p.waitForFunction(() => document.querySelector('#ok').textContent === 'Add these months')
    await p.click('#ok')
    assert.equal(await p.innerText('#total'), '4')
    await addSelection()
    await p.waitForFunction(() =>
      document.querySelector('#feedback').textContent.includes('No new months'),
    )
    assert.equal(await p.innerText('#total'), '4')
    await p.keyboard.press('Escape')
    await require('./test/deepseek-browser.cjs')(p)
    assert.deepEqual(errors, [])
    console.log(
      'PASS offline Chrome playback, downloads, locales, mobile, share, comparison, synthetic import',
    )
  } finally {
    await browser.close()
  }
}
inspect().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
