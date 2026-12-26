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
    await picks.first().click()
    assert.equal(await room.locator('.hit').count(), 1)
    assert.equal(await picks.last().isDisabled(), true)
    await click('bluffAgain')
    assert.equal(await room.locator('.hit').count(), 0)
    await click('bluffClose')
    await p.waitForFunction(() => !document.querySelector('#bluffPicks').childElementCount)
    await click('lang')
  }
  await p.setViewportSize({ width: 1440, height: 900 })
}
