const { test } = require('node:test')
const assert = require('node:assert/strict')
const { yearly, library } = require('../core.js')

function message(id, y, m, d, h) {
  return {
    type: 'event_msg',
    payload: { id, type: 'user_message' },
    timestamp: new Date(y, m - 1, d, h).toISOString(),
  }
}
test('calendar boundaries use device time, including leap day', () => {
  const l = library()
  l.ingest(
    JSON.stringify([
      message('a', 2023, 12, 31, 23),
      message('b', 2024, 2, 29, 0),
      message('c', 2024, 12, 31, 23),
      message('d', 2025, 1, 1, 0),
    ]),
  )
  const report = yearly(l.months, '2024')
  assert.deepEqual(report.totals, [null, 1, null, null, null, null, null, null, null, null, null, 1])
  assert.deepEqual(report.peakMonths, [1, 11])
  assert.equal(report.active, 2)
  assert.equal(report.total, 2)
  assert.equal(report.first, 1)
  assert.equal(report.last, 11)
})
test('sparse input reports the measured peak without counting a duplicate twice', () => {
  const l = library(),
    m = message('x', 2026, 1, 1, 19)
  l.ingest(JSON.stringify([m, m]))
  const report = yearly(l.months, '2026')
  assert.equal(report.peakHour, 18)
  assert.equal(report.bins[9], 15)
  assert.equal(report.total, 1)
  assert.equal(report.active, 1)
  assert.throws(() => yearly(l.months, '2025'), /empty/)
  assert.throws(() => yearly(l.months, '2026-01'), /year/)
})
