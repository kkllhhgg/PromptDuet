const test = require('node:test'),
  assert = require('node:assert/strict')
const duet = require('../core.js')
const { preview } = require('../logbook.js')
test('walkthrough logs reproduce two original prompts and one addition', async () => {
  const read = (name) =>
    new Blob([require('node:fs').readFileSync(require.resolve('../docs/log-' + name + '.jsonl'))])
  const initial = await preview(read('before'))
  const updated = await preview(read('after'), initial)
  assert.deepEqual(
    [initial.total, updated.added, updated.total, updated.lib.summary().duplicates],
    [2, 1, 3, 1],
  )
})
const file = (...events) => new Blob([events.join('\r\n')])
test('only appended bytes count, including records without IDs and cross-month updates', async () => {
  const records = [row(), row('abc')]
  const initial = await preview(file(...records))
  assert.deepEqual(await preview(file(...records), initial), { unchanged: true })
  const next = await preview(file(...records, row('abc'), row(), row('feb', '2026-02-02')), initial)
  assert.equal(next.total, 4)
  assert.equal(next.added, 2)
  assert.equal(next.lib.months.size, 2)
  assert.equal(next.lib.summary().duplicates, 1)
  assert.equal(count(initial.lib), 2)
  assert.ok(!JSON.stringify(next).includes('private'))
})
test('truncation, replacement, malformed suffixes and timezone changes leave the last import intact', async () => {
  const r = row('old')
  const base = await preview(file(r))
  for (const source of [file(''), file(row('new')), file(r, row('new'), '{'), file(r + '{}')])
    await assert.rejects(preview(source, base))
  await assert.rejects(preview(file(r), { ...base, zone: 'elsewhere' }), /changed/)
  assert.equal((await preview(file(r, row('new')), base)).added, 1)
  await assert.rejects(preview({ size: 33 * 1024 * 1024 }), /large/)
})
const row = (id, date = '2026-01-10') =>
  JSON.stringify({
    type: 'event_msg',
    timestamp: date + 'T12:00:00',
    payload: { id, type: 'user_message', message: 'private' },
  })
const count = (lib) => duet.sum(duet.aggregate(lib.months))
test('preview copies bins, daily counters and deduplication without replaying text', () => {
  let calls = 0
  const original = duet.library(() => calls++)
  original.ingestLine(row('first'))
  const preview = original.fork()
  preview.ingestLine(row('first'))
  preview.ingestLine(row('next'))
  assert.equal(count(preview), 2)
  assert.equal(preview.summary().duplicates, 1)
  assert.equal(original.summary().duplicates, 0)
  assert.equal(original.days.get('2026-01-10'), 1)
  assert.equal(count(original), 1)
  assert.equal(calls, 1)
  original.ingestLine(row('next'))
  assert.equal(count(original), 2)
  assert.throws(() => preview.ingestLine('[]'))
})
