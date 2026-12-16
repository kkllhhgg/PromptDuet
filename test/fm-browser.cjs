const assert = require('node:assert/strict')
module.exports = async (p) => {
  const open = async () => {
    await p.click('#fmOpen')
    await p.locator('#fmArt').evaluate((img) => img.decode())
    assert.equal(await p.isChecked('#fmActivity'), false)
  }
  await open()
  const markdown = () => p.inputValue('#fmEmbed')
  const base = await markdown()
  assert.match(base, /PromptDuet\.fm\.svg.*#find-your-bandmate/)
  await p.click('#fmRoll')
  const first = await markdown()
  assert.match(first, /DEMO · I’m .* Looking for .* to form/)
  await p.click('#fmRoll')
  assert.notEqual(first, await markdown())
  await p.click('#fmClear')
  assert.equal(await markdown(), base)
  await p.evaluate(() =>
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: undefined }),
  )
  await p.click('#fmCopy')
  assert.equal(
    await p.locator('#fmEmbed').evaluate((n) => n.value.slice(n.selectionStart, n.selectionEnd)),
    base,
  )
  await p.evaluate(() => {
    delete navigator.clipboard
  })
  await p.click('#fmRoll')
  await p.click('#fmClear')
  await p.locator('#fmRoom').screenshot({ path: 'artifacts/fm.png' })
  await p.selectOption('#fmTheme', 'paper')
  await p.check('#fmActivity')
  await p.uncheck('#fmMotion')
  const [file] = await Promise.all([p.waitForEvent('download'), p.click('#fmSave')])
  assert.equal(file.suggestedFilename(), 'PromptDuet.fm.svg')
  const svg = require('node:fs').readFileSync(await file.path(), 'utf8')
  assert.match(svg, /00–06/)
  assert.match(svg, /#faf3e2/)
  assert.match(svg, /DEMO/)
  assert.doesNotMatch(svg, /@keyframes|2026-12|PD1/)
  await p.click('#fmClose')
  await p.click('#lang')
  await p.setViewportSize({ width: 360, height: 800 })
  await p.emulateMedia({ reducedMotion: 'reduce' })
  await open()
  assert.equal(await p.isChecked('#fmMotion'), false)
  assert.match(await markdown(), /README.zh-CN.md#找到你的乐队搭档/)
  await p.click('#fmRoll')
  assert.match(await markdown(), /一起组建/)
  assert.ok(await p.locator('#fmRoom').evaluate((n) => n.scrollWidth <= n.clientWidth))
  await p.locator('#fmRoom').screenshot({ path: 'artifacts/fm-mobile.png' })
  await p.click('#fmClose')
  await p.emulateMedia({ reducedMotion: null })
  await p.setViewportSize({ width: 1440, height: 900 })
  await p.click('#lang')
}
