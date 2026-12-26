const assert = require('node:assert/strict')
module.exports = async (p) => {
  const click = (id) => p.click('#' + id)
  await p.evaluate(() => {
    Object.defineProperties(navigator, {
      canShare: { configurable: true, value: () => true },
      share: {
        configurable: true,
        value: async ({ files, text }) => {
          window.awardPayload = [files[0].type, text, files[0].size]
        },
      },
    })
  })
  await click('awardOpen')
  assert.equal(await p.locator('#awardRows li').count(), 12)
  assert.match(await p.textContent('#awardScope'), /5,882/)
  await p.locator('#awardRoom').screenshot({ path: 'artifacts/annual-awards.png' })
  await p.click('[data-chart="day"]')
  assert.ok((await p.locator('#awardRows li').count()) > 12)
  await p.click('[data-chart="hour"]')
  assert.match(await p.textContent('#awardRows'), /00:00/)
  const reason = await p.textContent('#awardReason')
  await p.locator('#awardChoices button').nth(1).click()
  assert.notEqual(await p.textContent('#awardReason'), reason)
  await p.evaluate(() =>
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: undefined }),
  )
  await click('awardCopy')
  const invite = await p.inputValue('#awardFallback')
  assert.match(invite, /Demo.*2026/)
  assert.ok(invite.endsWith('https://kkllhhgg.github.io/PromptDuet/#awards'))
  assert.ok(invite.includes(await p.locator('#awardChoices button').nth(1).textContent()))
  assert.doesNotMatch(invite, /5,?882|PD1/)
  await p.evaluate(() => delete navigator.clipboard)
  await click('awardSend')
  await p.waitForFunction(() => window.awardPayload)
  const [type, text, size] = await p.evaluate(() => {
    delete navigator.canShare
    delete navigator.share
    const payload = window.awardPayload
    delete window.awardPayload
    return payload
  })
  assert.equal(type, 'image/png')
  assert.equal(text, invite)
  assert.ok(size > 10000)
  await p.locator('#awardChoices button').first().click()
  assert.equal(await p.inputValue('#awardFallback'), '')
  const preview = () => p.locator('#awardPoster').evaluate((n) => n.toDataURL())
  const initial = await preview()
  const done = p.waitForEvent('download')
  await click('awardSave')
  const download = await done
  await download.saveAs('artifacts/award-export.png')
  const png = require('node:fs').readFileSync('artifacts/award-export.png')
  assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1080, 1350])
  assert.equal(png.toString('base64') === initial.split(',')[1], true)
  await click('awardDetails')
  assert.ok(initial !== (await preview()))
  await click('awardClose')
  await click('lang')
  await p.setViewportSize({ width: 375, height: 812 })
  await click('awardOpen')
  assert.equal(await p.isChecked('#awardDetails'), false)
  assert.ok(await p.locator('#awardRoom').evaluate((n) => n.scrollWidth <= n.clientWidth))
  await p.screenshot({ path: 'artifacts/award-mobile.png' })
  await p.setViewportSize({ width: 1440, height: 900 })
  await p.locator('#awardRoom').screenshot({ path: 'artifacts/annual-awards-zh.png' })
  await click('awardClose')
  await p.waitForFunction(() => !document.querySelector('#awardRows').childElementCount)
  await click('lang')
}
