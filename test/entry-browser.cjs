const assert = require('node:assert/strict')
module.exports = async (p) => {
  const base = p.url().split('#')[0]
  for (const [hash, room] of [
    ['challenge', 'bluffRoom'],
    ['draw', 'pressRoom'],
    ['buddy', 'buddyRoom'],
    ['persona', 'passRoom'],
    ['awards', 'awardRoom'],
    ['import', null],
  ]) {
    await p.goto('about:blank')
    await p.goto(base + '#' + hash)
    assert.equal(await p.evaluate(() => document.querySelector('dialog[open]')?.id ?? null), room)
    assert.ok(await p.locator('#music').evaluate((a) => a.paused))
  }
  await p.goto('about:blank')
  await p.goto(base)
}
