const assert = require('node:assert/strict')
module.exports = async (p) => {
  const click = (id) => p.click('#' + id)
  const total = () => p.textContent('#total')
  const event = (id) =>
    JSON.stringify({
      type: 'event_msg',
      timestamp: '2026-12-10T10:10:10',
      payload: { type: 'user_message', id, message: 'privateMarker' },
    })
  const pick = async (id, rows) => {
    const [chooser] = await Promise.all([p.waitForEvent('filechooser'), click(id)])
    await chooser.setFiles({
      name: 'sample.jsonl',
      mimeType: 'text/plain',
      buffer: Buffer.from(rows.join('\n')),
    })
  }
  const rows = [event('first'), event()]
  await click('libraryOpen')
  await p.click('#logPanel summary')
  await pick('logStart', rows)
  await p.waitForSelector('#libraryRestore')
  assert.match(await p.textContent('#libraryPreview'), /\+2/)
  await click('libraryRestore')
  assert.equal(await total(), '2')
  await click('lang')
  await p.setViewportSize({ width: 375, height: 812 })
  await click('libraryOpen')
  await pick('logUpdate', rows)
  await p.waitForFunction(() =>
    document.querySelector('#libraryPreview').textContent.includes('没有变化'),
  )
  await pick('logUpdate', [event('altered'), event()])
  await p.waitForFunction(() =>
    document.querySelector('#libraryPreview').textContent.includes('旧记录'),
  )
  assert.equal(await p.isVisible('#libraryRestore'), false)
  rows.push(event('first'), event())
  await pick('logUpdate', rows)
  await p.waitForSelector('#libraryRestore')
  assert.match(await p.textContent('#libraryPreview'), /\+1/)
  assert.equal(await total(), '2')
  await p.locator('#libraryDialog').screenshot({ path: 'artifacts/log-update.png' })
  await click('libraryClose')
  await click('libraryOpen')
  await pick('logUpdate', rows)
  await click('libraryRestore')
  assert.equal(await total(), '3')
  assert.ok(!(await p.content()).includes('privateMarker'))
  await click('demo')
  await click('libraryOpen')
  assert.equal(await p.isVisible('#logUpdate'), false)
  await click('libraryClose')
  await p.setViewportSize({ width: 1440, height: 900 })
  await click('lang')
}
