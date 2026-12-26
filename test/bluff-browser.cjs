const assert = require('node:assert/strict')
module.exports = async (p) => {
  const click = (id) => p.click('#' + id)
  for (const [width, locale] of [
    [1440, 'en'],
    [375, 'zh'],
  ]) {
    await p.setViewportSize({ width, height: width === 375 ? 812 : 900 })
    await click('bluffOpen')
    const room = p.locator('#bluffRoom'),
      picks = p.locator('#bluffPicks button')
    assert.equal(await picks.count(), 3)
    assert.ok(await room.evaluate((n) => n.scrollWidth <= n.clientWidth))
    await room.screenshot({ path: 'artifacts/bluff-' + locale + '.png' })
    const snapshot = () => p.locator('#bluffCard').evaluate((n) => n.toDataURL().split(',')[1])
    const original = await snapshot()
    await picks.first().click()
    assert.equal(await room.locator('.hit').count(), 1)
    assert.equal(await picks.last().isDisabled(), true)
    const revealed = await snapshot()
    assert.ok(original !== revealed)
    for (const [id, kind, expected] of [
      ['bluffSave', 'question', original],
      ['bluffReveal', 'answer', revealed],
    ]) {
      const pending = p.waitForEvent('download')
      await click(id)
      const file = await pending
      assert.ok(file.suggestedFilename().endsWith(kind + '.png'))
      const path = 'artifacts/' + locale + '-' + kind + '.png'
      await file.saveAs(path)
      assert.ok(require('fs').readFileSync(path).toString('base64') === expected)
    }
    await p.evaluate(() =>
      Object.defineProperty(navigator, 'clipboard', { configurable: true, value: undefined }),
    )
    await click('bluffCopy')
    const text = await p.inputValue('#bluffText')
    assert.ok(text.startsWith('[DEMO]'))
    assert.ok(text.endsWith('https://kkllhhgg.github.io/PromptDuet/#challenge'))
    assert.deepEqual(
      text.split('\n').slice(1, 4),
      await picks.evaluateAll((list) => list.map((b) => b.getAttribute('aria-label'))),
    )
    assert.doesNotMatch(text, /was the lie|才是假话|5,?882/)
    await p.evaluate(() => delete navigator.clipboard)
    await click('bluffAgain')
    assert.equal(await p.inputValue('#bluffText'), '')
    assert.equal(await room.locator('.hit').count(), 0)
    await click('bluffReveal')
    assert.equal(await room.locator('.hit').count(), 1)
    await click('bluffClose')
    await p.waitForFunction(() => !document.querySelector('#bluffPicks').childElementCount)
    await click('lang')
  }
  await p.setViewportSize({ width: 1440, height: 900 })
}
