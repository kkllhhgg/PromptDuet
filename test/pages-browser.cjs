// Run after node pages.cjs with Playwright and CHROME_PATH, as for browser.cjs.
const { chromium } = require('playwright')
const { pathToFileURL } = require('node:url')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const url = pathToFileURL('dist/pages/index.html').href
const repo = 'https://github.com/kkllhhgg/PromptDuet'
async function run() {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH })
  try {
    const issues = []
    fs.mkdirSync('artifacts', { recursive: true })
    for (const [locale, width] of [['en-US', 1280], ['zh-CN', 390]]) {
      const page = await browser.newPage({locale, viewport: {width, height: 850}, offline: true})
      page.setDefaultTimeout(5000)
      page.on('pageerror', e => issues.push(e.message))
      page.on('request', r => { if (/^https?:/.test(r.url())) issues.push(r.url()) })
      await page.goto(url)
      await require('./star-browser.cjs')(page, '#language')
      assert.equal(await page.getAttribute('html', 'lang'), locale.slice(0, 2) === 'zh' ? locale : 'en')
      assert.equal(await page.getAttribute('#fullStudio', 'href'), repo)
      const links = page.locator('a')
      assert.equal(await links.count(), 6)
      for (const link of await links.all()) {
        assert.equal(await link.getAttribute('href'), repo)
        assert.equal(await link.getAttribute('target'), '_blank')
        assert.equal(await link.getAttribute('rel'), 'noopener noreferrer')
      }
      assert.ok(await page.isHidden('#studio .nudge'))
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
      await page.screenshot({path: 'artifacts/pages-' + locale + '.png', fullPage: true})
      await page.click('#record')
      await page.waitForFunction(() => document.querySelector('#music').currentTime > 0)
      await page.click('#play')
      await page.evaluate(() => { document.querySelector('#music').currentTime = 11.8 })
      await page.click('#play')
      await page.waitForSelector('#studio .nudge')
      assert.equal(await page.locator('dialog[open]').count(), 0)
      await page.click('#choose')
      await page.setInputFiles('#files', {name:'invalid.json', mimeType:'application/json', buffer:Buffer.from('[]')})
      await page.waitForSelector('#feedback:not(:empty)')
      await page.setInputFiles('#files', 'docs/log-before.jsonl')
      await page.waitForSelector('#importRoom', {state: 'hidden'})
      assert.match(await page.textContent('#status'), /\d/)
      await page.click('#pair')
      const code = await page.inputValue('#code')
      await page.fill('#other', 'not valid')
      await page.click('#mix .primary')
      await page.waitForSelector('#error:not(:empty)')
      await page.fill('#other', code)
      await page.click('#mix .primary')
      assert.match(await page.textContent('#status'), /100%/)
      for (const type of ['png','wav']) {
        const [file] = await Promise.all([page.waitForEvent('download'), page.click('#' + type)])
        assert.ok(file.suggestedFilename().endsWith('.' + type))
        assert.ok(fs.statSync(await file.path()).size > 1000)
      }
      await page.click('#reset')
      assert.equal(await page.textContent('#status'), '')
      await page.click('#language')
      assert.equal(await page.getAttribute('html', 'lang'), locale === 'en-US' ? 'zh-CN' : 'en')
      await page.goto(url + '#draw')
      await page.waitForSelector('#pressRoom[open]')
      await page.click('#pressClear')
      assert.ok(await page.isDisabled('#pressPlay'))
      await page.click('#pressPad')
      await page.click('#pressPlay')
      await page.waitForFunction(() => document.querySelector('#pressAudio').currentTime > 0)
      await page.click('#pressPair')
      assert.match(await page.inputValue('#pressCode'), /^PD1-/)
      await Promise.all([page.waitForEvent('download'), page.click('#pressWAV')])
      await page.waitForSelector('#pressRoom .nudge')
      await page.click('#pressClose')
      for (const name of ['awards', 'challenge', 'persona', 'year', 'buddy', 'galaxy']) {
        const button = page.locator('[data-feature="' + name + '"]')
        const title = await button.locator('span').evaluate(node => node.firstChild.textContent)
        await page.goto(url + '#' + name)
        await page.waitForSelector('#detail[open]')
        assert.equal(await page.textContent('#featureName'), title)
        await page.keyboard.press('Escape')
        await button.click()
        await page.click('#detail .close')
      }
      await page.setViewportSize({ width: 320, height: 640 })
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
      await page.close()
    }
    assert.deepEqual(issues, [])
    console.log('Pages sampler passed offline in English and Chinese.')
  } finally {
    await browser.close()
  }
}
run().catch(error => {
  console.error(error)
  process.exitCode = 1
})
