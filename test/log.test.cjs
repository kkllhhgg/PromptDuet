const test = require('node:test'),
  assert = require('node:assert/strict')
const duet = require('../core.js')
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
