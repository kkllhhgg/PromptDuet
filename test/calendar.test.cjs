const { test } = require('node:test')
const assert = require('node:assert/strict')
const c = require('../calendar.js')
const { library } = require('../core.js')
test('daily counts use local dates and the same message deduplication as the studio', () => {
  const lib = library()
  const event = (id, day) => ({
    type: 'event_msg',
    timestamp: new Date(2024, 1, day, 23, 59).toISOString(),
    payload: { type: 'user_message', id },
  })
  lib.ingest(JSON.stringify([event('a', 29), event('a', 29), event('b', 29), event('c', 30)]))
  assert.deepEqual(
    [...lib.days],
    [
      ['2024-02-29', 2],
      ['2024-03-01', 1],
    ],
  )
  assert.equal(c.week(lib.days, '2024-02-26').total, 3)
})
test('Monday windows preserve Sunday and New Year without shifting missing days', () => {
  const days = new Map([
    ['2025-01-05', 2],
    ['2024-12-30', 4],
    ['2025-01-06', 1],
  ])
  assert.deepEqual(c.weeks(days), ['2025-01-06', '2024-12-30'])
  assert.deepEqual(c.week(days, '2024-12-30'), {
    start: '2024-12-30',
    end: '2025-01-05',
    values: [4, null, null, null, null, null, 2],
    total: 6,
    active: 2,
  })
  assert.equal(c.week(days, '2024-12-23').total, null)
  assert.equal(c.shift('2025-03-09', 1), '2025-03-10')
})
test('12-month history preserves gaps and ends on the selected month', () => {
  const months = new Map([
    ['2024-02', [2, 1]],
    ['2025-01', [4]],
  ])
  const rows = c.annualWindow(months, '2025-01')
  assert.equal(rows.length, 12)
  assert.equal(rows[0].key, '2024-02')
  assert.equal(rows[1].total, null)
  assert.equal(rows.at(-1).total, 4)
  assert.equal(
    [...c.demoDays(months).values()].reduce((a, b) => a + b),
    7,
  )
})
