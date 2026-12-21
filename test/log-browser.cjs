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
  await p.selectOption('#period', '2026-12')
  await click('duet')
  await click('example')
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
  assert.equal(await p.locator('#deltaBars i').count(), 12)
  assert.match(await p.textContent('#deltaDetail'), /重复 ID 1 条/)
  assert.match(await p.textContent('#deltaPeak'), /10:00–12:00/)
  assert.equal(await total(), '2')
  await p.locator('#libraryDialog').screenshot({ path: 'artifacts/log-update.png' })
  await click('libraryClose')
  await click('libraryOpen')
  assert.equal(await p.isVisible('#delta'), false)
  await pick('logUpdate', rows)
  await click('libraryRestore')
  assert.equal(await total(), '3')
  assert.equal(await p.inputValue('#period'), '2026-12')
  assert.equal(await p.getAttribute('#duet', 'aria-pressed'), 'true')
  await click('libraryOpen')
  await pick('logStart', rows)
  await click('libraryRestore')
  assert.equal(await p.inputValue('#period'), '')
  assert.equal(await p.getAttribute('#solo', 'aria-pressed'), 'true')
  assert.ok(!(await p.content()).includes('privateMarker'))
  await click('demo')
  await click('libraryOpen')
  assert.equal(await p.isVisible('#logUpdate'), false)
  await click('libraryClose')
  await p.setViewportSize({ width: 1440, height: 900 })
  await click('lang')
  await p.evaluate((rows) => {
    window.fakeLog = { rows, reads: 0, picks: 0 }
    window.showOpenFilePicker = async () => {
      fakeLog.picks++
      return [
        {
          getFile: async () => {
            fakeLog.reads++
            if (fakeLog.denied) throw Error('denied')
            return new File([fakeLog.rows.join('\n')], 'test.jsonl')
          },
        },
      ]
    }
  }, rows)
  await click('libraryOpen')
  await p.click('#logPanel summary')
  await click('logConnect')
  await click('libraryRestore')
  await click('libraryOpen')
  assert.equal(await p.evaluate(() => fakeLog.reads), 1)
  await p.evaluate(() => (fakeLog.denied = true))
  await click('logConnect')
  await p.waitForFunction(() =>
    document.querySelector('#libraryPreview').textContent.includes('Cannot reopen'),
  )
  await p.evaluate((r) => {
    fakeLog.denied = false
    fakeLog.rows.push(r)
  }, event('later'))
  await click('logConnect')
  await click('libraryRestore')
  assert.equal(await total(), '4')
  assert.equal(await p.evaluate(() => fakeLog.picks), 1)
  await p.evaluate((r) => fakeLog.rows.push(r), event('live'))
  await click('liveBadge')
  assert.equal(await p.isVisible('#libraryHint'), false)
  assert.equal(await p.isVisible('#tape'), true)
  await p.check('#watchLog')
  await p.waitForFunction(() => document.querySelector('#watchState').textContent.includes('+1'))
  await click('libraryClose')
  assert.equal(await total(), '4')
  await click('liveBadge')
  await p.waitForSelector('#libraryRestore')
  await p.locator('#libraryDialog').screenshot({ path: 'artifacts/live-window.png' })
  await click('libraryRestore')
  assert.equal(await total(), '5')
  assert.equal(await p.getAttribute('#liveBadge', 'data-live'), 'true')
  await click('libraryOpen')
  await click('logForget')
  assert.ok(await p.isVisible('#libraryHint'))
  assert.equal(await p.isVisible('#logForget'), false)
  assert.equal(await p.getAttribute('#liveBadge', 'data-live'), 'false')
  assert.equal(await total(), '5')
  await click('libraryClose')
  await click('demo')
  await p.evaluate(() => {
    delete window.fakeLog
    delete window.showOpenFilePicker
  })
}
