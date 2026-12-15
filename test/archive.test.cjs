const { test } = require('node:test')
const assert = require('node:assert/strict')
const { texts } = require('../archive.js')
const zip = require('./zip-fixture.cjs')
const entry = { name: 'conversations.json', text: '[{"sample":"测试"}]' }
const pack = (rows) => new File([zip(rows, 'test archive')], 'example.zip')
const collect = (...files) => Array.fromAsync(texts(files))

test('reads numbered compressed and stored parts without parsing unrelated attachments', async () => {
  const docs = await collect(
    pack([
      { ...entry, name: 'conversations-001.json' },
      { ...entry, name: 'history/conversations_2.json', method: 0 },
      { ...entry, name: 'files/image.jpg', method: 99, size: 80_000_000 },
      { ...entry, name: 'private.json' },
    ]),
  )
  assert.deepEqual(docs, [entry.text, entry.text])
})
test('accepts ordinary logs and a ZIP in one import', async () => {
  assert.deepEqual(await collect(new File(['{}'], 'log.jsonl'), pack([entry])), ['{}', entry.text])
})
test('limits the total decoded bytes before yielding the first record', async () => {
  const archive = pack([{ ...entry, size: 32 * 1024 * 1024 }])
  await assert.rejects(texts([new File(['x'], 'a.json'), archive]).next(), /large/)
})
test('rejects incomplete files, wrong size and bad checksum', async () => {
  for (const f of [
    new File(['bad'], 'a.zip'),
    pack([{ ...entry, size: 1 }]),
    pack([{ ...entry, corrupt: true }]),
  ])
    await assert.rejects(collect(f), /invalidZip/)
})
test('explains missing conversations, encryption and unsupported compression', async () => {
  await assert.rejects(collect(pack([{ ...entry, name: 'notes.json' }])), /missingZip/)
  for (const attr of [{ encrypted: true }, { method: 99 }])
    await assert.rejects(collect(pack([{ ...entry, ...attr }])), /unsupportedZip/)
})
