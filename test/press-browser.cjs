const assert = require('node:assert/strict')
module.exports = async (p) => {
  const click = (id) => p.click('#' + id)
  const total = await p.innerText('#total')
  await click('pressOpen')
  const pad = p.locator('#pressPad')
  await p.locator('#pressRoom').screenshot({ path: 'artifacts/draw-en.png' })
  await click('pressClear')
  assert.ok(await p.isDisabled('#pressPlay'))
  assert.equal(await p.locator('#pressExports button:disabled').count(), 3)
  const r = await pad.boundingBox()
  await p.mouse.move(r.x + 2, r.y + 5)
  await p.mouse.down()
  await p.mouse.move(r.x + r.width - 2, r.y + r.height * 0.6)
  await p.mouse.up()
  assert.ok(await pad.locator('input').evaluateAll((xs) => xs.every((x) => Number(x.value) > 0)))
  await click('pressPlay')
  await p.waitForFunction(() => document.querySelector('#pressAudio').currentTime > 0.1)
  await pad.locator('input').last().press('ArrowUp')
  assert.ok(await p.locator('#pressAudio').evaluate((a) => a.paused))
  for (const [id, ext] of [
    ['pressPNG', 'png'],
    ['pressWAV', 'wav'],
  ]) {
    const pending = p.waitForEvent('download')
    await click(id)
    const file = await pending
    assert.equal(file.suggestedFilename(), 'PromptDuet.draw.' + ext)
    const dest = 'artifacts/draw.' + ext
    await file.saveAs(dest)
    const bytes = require('node:fs').readFileSync(dest)
    if (ext === 'png')
      assert.deepEqual([bytes.readUInt32BE(16), bytes.readUInt32BE(20)], [1350, 1350])
    else assert.equal(bytes.toString('ascii', 0, 4), 'RIFF')
  }
  await click('pressPair')
  const core = require('../core.js')
  assert.deepEqual(
    core.decode(await p.inputValue('#pressCode')),
    core.quantize(await pad.locator('input').evaluateAll((xs) => xs.map((x) => Number(x.value)))),
  )
  await click('pressClear')
  assert.equal(await p.inputValue('#pressCode'), '')
  await p.locator('#pressStyles button').first().click()
  await click('pressClose')
  assert.equal(await p.innerText('#total'), total)
  await click('lang')
  await p.setViewportSize({ width: 375, height: 812 })
  await click('pressOpen')
  await p.locator('#pressStyles button').last().click()
  await p.locator('#pressRoom').screenshot({ path: 'artifacts/draw-zh.png' })
  assert.ok(await p.locator('#pressRoom').evaluate((n) => n.scrollWidth <= n.clientWidth))
  await click('pressClose')
  await click('lang')
  await p.setViewportSize({ width: 1440, height: 900 })
}
