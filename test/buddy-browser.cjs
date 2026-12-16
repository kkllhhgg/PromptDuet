const assert = require('node:assert/strict')
module.exports = async (p) => {
  const click = (id) => p.click('#' + id)
  const rank = () => p.textContent('#buddyRank')
  await click('buddyOpen')
  assert.ok((await p.textContent('#buddyName')).length)
  await click('buddyPet')
  assert.match(await rank(), /1 day ·/)
  await click('echoStart')
  const tune = await p.evaluate(() =>
    EchoGame.phrase(Bond.day(), Cast.ids.indexOf(Cast.identify(Duet.aggregate(months, key)).id)),
  )
  for (const i of tune) await p.locator('#echoPads button').nth(i).click()
  assert.match(await rank(), /★ 1/)
  assert.match(await p.textContent('#buddyLine'), /Perfect/)
  await click('echoStart')
  await click('buddyPet')
  await click('buddyQuiet')
  assert.equal(await p.getAttribute('#buddyQuiet', 'aria-pressed'), 'true')
  await p.locator('#buddyRoom').screenshot({ path: 'artifacts/buddy.png' })
  await p.evaluate(() =>
    Object.defineProperty(window, 'documentPictureInPicture', { value: undefined, configurable: true }),
  )
  const [child] = await Promise.all([p.waitForEvent('popup'), click('buddyPin')])
  await child.click('#face')
  assert.ok(await child.textContent('footer span'))
  await child.screenshot({ path: 'artifacts/buddy-mini.png' })
  await child.click('footer button')
  await p.waitForSelector('#buddyRoom[open]')
  await p.evaluate(() => {
    delete window.documentPictureInPicture
  })
  await click('buddyClose')
  await click('lang')
  await p.setViewportSize({ width: 360, height: 800 })
  await click('buddyOpen')
  assert.match(await rank(), /1 天/)
  await click('buddyQuiet')
  await p.locator('#buddyRoom').screenshot({ path: 'artifacts/buddy-zh.png' })
  const saved = () => p.evaluate(() => BuddySave.load(localStorage))
  assert.equal(await saved(), null)
  await p.click('#buddyMemory summary')
  await p.check('#rememberBuddy')
  assert.equal((await saved()).stars, 1)
  const [file] = await Promise.all([p.waitForEvent('download'), click('buddySave')])
  const data = JSON.parse(require('node:fs').readFileSync(await file.path(), 'utf8'))
  assert.deepEqual(data, await saved())
  await p.uncheck('#rememberBuddy')
  assert.equal(await saved(), null)
  p.once('dialog', (d) => d.accept())
  await p.setInputFiles('#buddyFile', {
    name: 'buddy.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify({ ...data, days: 7 })),
  })
  await p.waitForFunction(() => document.querySelector('#buddyRank').textContent.includes('7 天'))
  await p.click('#buddyMemory summary')
  await p.locator('#buddyRoom').screenshot({ path: 'artifacts/buddy-unlocked.png' })
  await click('buddyClose')
  await p.setViewportSize({ width: 1440, height: 900 })
  await click('lang')
}
