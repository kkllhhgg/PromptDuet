const assert = require('node:assert/strict')
const zip = require('./zip-fixture.cjs')
module.exports = async (p) => {
  const text = JSON.stringify(
    ['a', 'b'].map((id) => ({
      id,
      mapping: {
        1: {
          message: {
            inserted_at: '2026-06-15T08:35:12',
            fragments: [
              { type: 'REQUEST', content: 'private example' },
              { type: 'THINK', content: 'never display' },
            ],
          },
        },
      },
    })),
  )
  await p.click('#import')
  assert.match(await p.innerText('#importGuide'), /DeepSeek/)
  await p.setInputFiles('#files', {
    name: 'export.zip',
    mimeType: 'application/zip',
    buffer: zip([{ name: 'DeepSeek/conversations.json', text }]),
  })
  await p.waitForSelector('#dialog', { state: 'hidden' })
  assert.equal(await p.innerText('#total'), '2')
  assert.equal(await p.innerText('#peak'), '08:00–10:00')
  assert.doesNotMatch(await p.innerText('body'), /never display|private example/)
}
