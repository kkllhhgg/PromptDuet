const assert = require('node:assert/strict')
module.exports = async (p) => {
  await require('./star-browser.cjs')(p, '#lang')
  const repo = p.locator('#studioCredit a')
  assert.equal(await repo.getAttribute('href'), 'https://github.com/kkllhhgg/PromptDuet')
  assert.equal(await repo.getAttribute('rel'), 'noopener noreferrer')
  assert.ok(await p.isVisible('#studioCredit .private'))
  await p.click('#import')
  await p.click('#openSaved')
  await p.click('#libraryClose')
  await p.click('#import')
  await p.locator('#dialog').screenshot({ path: 'artifacts/import9.png' })
  await p.click('#tryDemo')
  await p.waitForSelector('#deck.spinning')
  await p.locator('#music').evaluate((audio) => {
    audio.currentTime = 7
  })
  await p.waitForSelector('#studioCredit .liked')
  assert.equal(await repo.textContent(), 'Tap ⭐ on GitHub')
  await p.click('#play')
  await p.waitForSelector('#deck:not(.spinning)')
  await p.click('#spin')
  await p.waitForSelector('#deck.spinning')
  await p.click('#play')
  await p.waitForSelector('#deck:not(.spinning)')
  await p.evaluate(() => {
    document.querySelector('#play').click()
    document.querySelector('#lang').click()
  })
  await p.emulateMedia({ reducedMotion: 'reduce' })
  assert.equal(await p.locator('#vinyl').evaluate((n) => getComputedStyle(n).animationName), 'none')
  for (const locale of ['zh', 'en']) {
    for (const width of [320, 375, 768, 852, 1024, 1440]) {
      await p.setViewportSize({ width, height: width === 320 ? 640 : 900 })
      assert.ok(
        await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        locale + width,
      )
      assert.ok(
        await p.locator('#play').evaluate((n) => n.getBoundingClientRect().bottom <= innerHeight),
        locale + ' player ' + width,
      )
      if (width === 375 || width === 1440)
        await p.screenshot({ path: 'artifacts/desk-' + locale + width + '.png', fullPage: true })
    }
    if (locale === 'zh') {
      assert.doesNotMatch(await p.textContent('#note'), /无法播放/)
      await p.click('#lang')
    }
  }
  await p.emulateMedia({ reducedMotion: null })
  await p.click('#explore')
  await p.waitForFunction(() => document.activeElement.id === 'shelf')
  assert.equal(await p.locator('#shelf button svg').count(), 6)
  assert.ok(
    await p
      .locator('#shelf button')
      .evaluateAll((cards) =>
        cards.every((n) => n.innerText.trim() && n.scrollWidth <= n.clientWidth),
      ),
  )
  await p.click('#shelf a')
  await p.evaluate(() => {
    history.replaceState(null, '', location.pathname ? location.href.split('#')[0] : location.href)
    scrollTo(0, 0)
  })
}
