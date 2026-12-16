const assert = require('node:assert/strict')
const fs = require('node:fs')
module.exports = async function checkPass(p) {
  // Never invoke the host clipboard or a real share sheet in tests.
  await p.evaluate(() => {
    Object.defineProperties(navigator, {
      clipboard: {
        configurable: true,
        value: {
          writeText: async () => {
            throw Error('denied')
          },
        },
      },
      canShare: { configurable: true, value: ({ files }) => files[0].type === 'image/png' },
      share: {
        configurable: true,
        value: async ({ files, text }) => {
          window.shared = { name: files[0].name, size: files[0].size, text }
          throw new DOMException('cancelled', 'AbortError')
        },
      },
    })
  })
  await p.click('#meet')
  assert.equal(await p.innerText('#artistName'), 'Neon Fox')
  assert.match(await p.innerText('#whyArtist'), /18:00/)
  assert.equal(await p.locator('#castMonths button').count(), 12)
  await p.screenshot({ path: 'artifacts/pass.png', animations: 'disabled' })
  await p.click('#copyInvite')
  await p.waitForSelector('#inviteText:visible')
  assert.match(await p.inputValue('#inviteText'), /Neon Fox/)
  assert.doesNotMatch(await p.inputValue('#inviteText'), /2026|18:00|PD1-/)
  const imprint = () => p.locator('#passCanvas').evaluate((c) => c.toDataURL().slice(-45000))
  const plain = await imprint()
  await p.click('#myAwards')
  assert.equal(await p.inputValue('#inviteText'), '')
  assert.equal(await p.locator('#badgeTiles button').count(), 8)
  await p.click('#badgeTiles [value="tour"]')
  assert.ok(await p.isDisabled('#pin'))
  assert.ok(await p.isHidden('#revisit'))
  assert.match(await p.innerText('#badgeWhy'), /two different years/)
  await p.click('#badgeTiles [value="encore"]')
  assert.match(await p.innerText('#badgeWhy'), /Encore/)
  await p.click('#pin')
  assert.match(await p.getAttribute('#passCanvas', 'aria-label'), /Encore/)
  assert.ok((await imprint()) !== plain)
  await p.screenshot({ path: 'artifacts/badges.png', animations: 'disabled' })
  await p.click('#formBand')
  await p.click('#lineup [value="owl"]')
  assert.equal(await p.innerText('#bandName'), 'Lunar Arcade')
  assert.doesNotMatch(await p.getAttribute('#passCanvas', 'aria-label'), /Encore|2026|18:00/)
  await p.screenshot({ path: 'artifacts/duo.png', animations: 'disabled' })
  await p.click('#sendPass')
  await p.waitForFunction(() => !!window.shared)
  const shared = await p.evaluate(() => window.shared)
  assert.match(shared.text, /Lunar Arcade/)
  assert.equal(shared.name, 'PromptDuet.tour.4.png')
  assert.ok(shared.size > 10000)
  assert.equal(await p.innerText('#shareStatus'), '')
  const tour = p.waitForEvent('download')
  await p.click('#savePass')
  const poster = await tour
  assert.equal(poster.suggestedFilename(), 'PromptDuet.tour.4.png')
  await poster.saveAs('artifacts/tour.png')
  await p.click('#lineup [value="fox"]')
  assert.equal(await p.innerText('#bandName'), 'Neon Arcade')
  await p.click('#myAwards')
  assert.match(await p.getAttribute('#passCanvas', 'aria-label'), /Encore/)
  await p.click('#pinLabel')
  assert.ok((await imprint()) === plain)
  await p.click('#badgeTiles [value="trio"]')
  await p.click('#revisit')
  assert.equal(await p.inputValue('#passRange'), '2026-03')
  await p.selectOption('#passRange', '2026-12')
  const image = p.waitForEvent('download')
  await p.click('#savePass')
  const pass = await image
  assert.equal(pass.suggestedFilename(), 'PromptDuet.band.fox.png')
  await pass.saveAs('artifacts/pass-card.png')
  const png = fs.readFileSync('artifacts/pass-card.png')
  assert.equal(png.readUInt32BE(16), 1080)
  assert.equal(png.readUInt32BE(20), 1350)
  await p.click('#castMonths button[value="2026-11"]')
  assert.equal(await p.inputValue('#passRange'), '2026-11')
  assert.notEqual(await p.innerText('#artistName'), 'Neon Fox')
  await p.selectOption('#passRange', '')
  await p.keyboard.press('Escape')
  await p.waitForFunction(() => !document.querySelector('#artistName').textContent)
  assert.equal(await p.inputValue('#period'), '2026-12')
  await p.evaluate(() => {
    for (const name of ['clipboard', 'canShare', 'share']) delete navigator[name]
    delete window.shared
  })
  await p.click('#lang')
  await p.setViewportSize({ width: 390, height: 844 })
  await p.click('#meet')
  assert.equal(await p.innerText('#artistName'), '霓虹狐')
  assert.ok(await p.isHidden('#pinLabel'))
  await p.screenshot({ path: 'artifacts/pass-mobile.png', animations: 'disabled' })
  await p.click('#formBand')
  await p.click('#lineup [value="owl"]')
  assert.equal(await p.innerText('#bandName'), '月下街机')
  await p.locator('#passRoom').evaluate((e) => (e.scrollTop = 0))
  await p.screenshot({ path: 'artifacts/duo-mobile.png', animations: 'disabled' })
  for (const width of [320, 360, 390]) {
    await p.setViewportSize({ width, height: 568 })
    for (const tab of ['myAwards', 'myRole', 'formBand']) {
      await p.locator('#' + tab).evaluate((el) => el.click())
      const sizes = await p
        .locator('#passRoom')
        .evaluate((e) => [
          e.scrollWidth - e.clientWidth,
          document.getElementById('passActions').offsetHeight,
        ])
      assert.equal(sizes[0], 0)
      assert.ok(sizes[1] < 80, 'compact sharing actions should fit one row')
    }
  }
  assert.ok(await p.locator('#passRoom').evaluate((e) => e.scrollWidth <= e.clientWidth))
  await p.click('#passClose')
  await p.setViewportSize({ width: 1440, height: 900 })
  await p.click('#lang')
}
