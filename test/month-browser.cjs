const assert = require('node:assert/strict')
module.exports = async function monthChecks(p) {
  await p.click('#monthOpen')
  assert.equal(await p.inputValue('#monthPicker'), '2026-12')
  assert.equal(await p.innerText('#monthArtists'), 'Bass Bear → Neon Fox')
  assert.match(await p.getAttribute('#monthCanvas', 'aria-label'), /716/)
  await p.screenshot({ path: 'artifacts/month.png' })
  await p.selectOption('#monthPicker', '2026-01')
  const pending = p.waitForEvent('download')
  await p.click('#monthSave')
  const image = await pending
  assert.equal(image.suggestedFilename(), 'PromptDuet.2026-01.monthly.png')
  await image.saveAs('artifacts/month-card.png')
  const bytes = require('node:fs').readFileSync('artifacts/month-card.png')
  assert.equal(bytes.readUInt32BE(16), 1080)
  assert.equal(bytes.readUInt32BE(20), 1350)
  assert.ok(
    await p
      .locator('#monthCanvas')
      .evaluate(
        (canvas, expected) => canvas.toDataURL().split(',')[1] === expected,
        bytes.toString('base64'),
      ),
  )
  assert.match(await p.innerText('#monthExplanation'), /No records/)
  await p.keyboard.press('Escape')
  await p.waitForFunction(() => !document.querySelector('#monthCanvas').hasAttribute('aria-label'))
  assert.equal(await p.inputValue('#period'), '2026-12')
  await p.click('#lang')
  await p.setViewportSize({ width: 390, height: 844 })
  await p.click('#monthOpen')
  await p.screenshot({ path: 'artifacts/month-mobile.png' })
  assert.equal(await p.innerText('#monthArtists'), '低音熊 → 霓虹狐')
  assert.ok(await p.locator('#monthDialog').evaluate((e) => e.scrollWidth === e.clientWidth))
  await p.click('#monthListen')
  assert.equal(await p.getAttribute('#past', 'aria-pressed'), 'true')
  await p.click('#demo')
  await p.setViewportSize({ width: 1440, height: 900 })
  await p.click('#lang')
}
