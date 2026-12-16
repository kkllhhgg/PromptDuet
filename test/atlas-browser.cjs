const assert = require('node:assert/strict')
module.exports = async (p) => {
  const read = (id) => p.textContent('#' + id)
  await p.click('#atlasOpen')
  assert.ok((await p.locator('#topicPick option').count()) > 15)
  const picture = () => p.locator('#sky').screenshot()
  await p.screenshot({ path: 'artifacts/atlas.png' })
  const before = await picture()
  await p.press('#sky', 'ArrowRight')
  assert.ok(!before.equals(await picture()))
  await p.locator('#atlasLinks button').first().click()
  const input = (messages) =>
    p.setInputFiles('#atlasFiles', {
      name: 'x.jsonl',
      mimeType: 'text/plain',
      buffer: Buffer.from(
        messages
          .map((message, i) =>
            JSON.stringify({
              type: 'event_msg',
              timestamp: '2026-0' + (i + 1) + '-15T12:00:00Z',
              payload: { type: 'user_message', id: String(i), message },
            }),
          )
          .join('\n'),
      ),
    })
  await input(['private_marker_270 AI python', 'python music'])
  await p.waitForFunction(() => document.querySelector('#atlasSource').textContent.includes('2/2'))
  assert.equal(await read('orbitCount'), '2')
  const exportMap = async (name) => {
    const [file] = await Promise.all([p.waitForEvent('download'), p.click('#skySave')])
    const path = 'artifacts/' + name + '.png'
    await file.saveAs(path)
    const bytes = require('node:fs').readFileSync(path)
    assert.equal(bytes.readUInt32BE(16), 1080)
    assert.equal(bytes.readUInt32BE(20), 1350)
    return bytes
  }
  assert.equal(await p.isChecked('#skyNames'), false)
  const hidden = await exportMap('sky-hidden')
  await p.check('#skyNames')
  assert.ok(!hidden.equals(await exportMap('sky-labeled')))
  await p.press('#skyMonth', 'Home')
  assert.match(await read('skyDate'), /2026-01/)
  assert.doesNotMatch(await read('topicPick'), /music/i)
  await p.click('#skyPlay')
  await p.waitForFunction(() => document.querySelector('#skyPlay').textContent.includes('Play'))
  assert.match(await read('skyDate'), /2026-02/)
  assert.match(await read('topicPick'), /music/i)
  assert.ok(!(await p.content()).includes('private_marker_270'))
  await input(['zzzzzz'])
  await p.waitForFunction(() => document.querySelector('#atlasStatus').textContent.length > 0)
  assert.match(await read('atlasSource'), /2\/2/)
  await p.click('#atlasClose')
  await p.waitForFunction(() => !document.querySelector('#atlasSource').textContent)
  await p.click('#lang')
  await p.setViewportSize({ width: 390, height: 844 })
  await p.click('#atlasOpen')
  assert.equal(await p.isChecked('#skyNames'), false)
  assert.ok((await p.locator('#topicPick option').count()) > 15)
  await p.locator('#sky').screenshot()
  const box = await p.locator('#atlasImport').boundingBox()
  assert.ok(box.y + box.height <= 844)
  await p.screenshot({ path: 'artifacts/atlas-mobile.png' })
  await p.click('#atlasClose')
  await p.setViewportSize({ width: 1440, height: 900 })
  await p.click('#lang')
}
