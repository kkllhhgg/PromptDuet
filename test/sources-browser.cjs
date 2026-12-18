const assert = require('node:assert/strict')
module.exports = async (studio) => {
  // Test the file:// store separately. Chromium requires an origin for OPFS fixtures.
  assert.equal(
    await studio.evaluate(async () => {
      await savedLog('save', { test: true })
      const result = await savedLog('read')
      await savedLog('erase')
      return result.test
    }),
    true,
  )
  const p = await studio.context().browser().newPage({locale:'en-US'})
  const errors = []
  p.on('pageerror', (e) => errors.push(e.message))
  await p.route('**/*', (route) =>
    route.request().url() === 'https://studio.invalid/'
      ? route.fulfill({ path: 'dist/PromptDuet.html', contentType: 'text/html' })
      : route.abort(),
  )
  await p.goto('https://studio.invalid/')
  p.setDefaultTimeout(8000)
  try {
    const click = (id) => p.click('#' + id)
    const row = (id) =>
      JSON.stringify({
        type: 'event_msg',
        timestamp: '2026-12-01T13:00:00',
        payload: { type: 'user_message', id, message: 'privateTest' },
      })
    await p.evaluate(async (text) => {
      const dir = await navigator.storage.getDirectory()
      const h = await dir.getFileHandle('fixture.jsonl', { create: true })
      const stream = await h.createWritable()
      await stream.write(text)
      await stream.close()
      window.showOpenFilePicker = async () => [h]
    }, row('first'))
    await click('liveBadge')
    await click('logConnect')
    await click('libraryRestore')
    await click('liveBadge')
    await click('saveLog')
    await p.waitForSelector('#eraseLog')
    await p.reload()
    await click('liveBadge')
    await p.waitForSelector('#resumeLog')
    assert.equal(await p.isVisible('#libraryRestore'), false)
    await click('resumeLog')
    await click('libraryRestore')
    assert.equal(await p.textContent('#total'), '1')
    await click('liveBadge')
    await click('eraseLog')
    await p.waitForSelector('#eraseLog', { state: 'hidden' })
    assert.equal(await p.evaluate(() => savedLog('read')), undefined)
    await click('logForget')
    await click('libraryClose')
    await click('demo')
    await p.reload()
    assert.deepEqual(errors, [])
  } finally {
    await p.close()
  }
}
