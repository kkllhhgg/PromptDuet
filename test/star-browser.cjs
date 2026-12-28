const assert = require('node:assert/strict')

// Exercise the link without contacting GitHub or touching the visitor's account.
module.exports = async (page, toggle) => {
  const link = page.locator('#githubStar')
  const url = 'https://github.com/kkllhhgg/PromptDuet'
  const original = page.url()
  const viewport = page.viewportSize()
  assert.equal(await link.getAttribute('href'), url)
  assert.equal(await link.getAttribute('target'), '_blank')
  assert.equal(await link.getAttribute('rel'), 'noopener noreferrer')
  for (let i = 0; i < 2; i++) {
    const hint = await link.getAttribute('aria-label')
    const lang = await page.getAttribute('html', 'lang')
    assert.equal(await link.textContent(), lang.startsWith('zh') ? '点⭐' : 'Tap ⭐')
    assert.match(hint, lang.startsWith('zh') ? /去 GitHub 点⭐/ : /⭐ on GitHub/)
    assert.equal(await link.getAttribute('title'), hint)
    for (const width of [320, 375, 381, 390, 420, 540, 541, 768, 1280]) {
      await page.setViewportSize({ width, height: viewport.height })
      const fits = await link.evaluate(a => {
        const rect = n => n.getBoundingClientRect()
        const nav = a.closest('nav')
        return rect(a).width >= 32 && rect(a).height >= 32 &&
          rect(nav).height <= 48 && rect(nav).right <= innerWidth &&
          rect(nav).left > rect(document.querySelector('.brand')).right
      })
      assert.ok(fits, lang + ' header at ' + width)
    }
    await page.click(toggle)
  }
  await page.setViewportSize(viewport)
  const mock = route => route.fulfill({ contentType: 'text/html', body: '<title>Repository</title>' })
  await page.context().route(url, mock)
  try {
    const [popup] = await Promise.all([page.waitForEvent('popup'), link.click()])
    await popup.waitForLoadState()
    assert.equal(popup.url(), url)
    assert.ok(await popup.evaluate(() => !window.opener && !document.referrer))
    await popup.close()
    assert.equal(page.url(), original)
  } finally {
    await page.context().unroute(url, mock)
  }
}
