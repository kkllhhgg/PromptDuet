const { test } = require('node:test')
const assert = require('node:assert/strict')
const { preferred, summarize } = require('../monthly.js')
const early = [8, 7, 7, ...Array(9).fill(0)]
const late = early.slice().reverse()
test('January can compare to December with a changed role and non-overlapping hours', () => {
  const months = new Map([
    ['2025-01', early],
    ['2024-12', late],
  ])
  const report = summarize(months, '2025-01')
  assert.equal(report.role, 'owl')
  assert.equal(report.comparison.role, 'fox')
  assert.equal(report.comparison.delta, 0)
  assert.equal(report.comparison.overlap, 0)
  assert.equal(report.comparison.key, '2024-12')
  assert.equal(preferred(months, '2024'), '2024-12')
  assert.equal(preferred(months, ''), '2025-01')
})
test('a missing month never becomes an invented baseline', () => {
  const months = new Map([
    ['2025-03', Array(12).fill(1)],
    ['2025-01', early],
  ])
  const report = summarize(months, preferred(months, '2025'))
  assert.equal(report.comparison, null)
  assert.equal(report.peaks.length, 12)
  assert.throws(() => summarize(months, '2025-02'), /month/)
  assert.equal(preferred(months, '2025-01'), '2025-01')
})
test('volume can drop with the same rhythm and reports own their counts', () => {
  const months = new Map([
    ['2024-02', late.map((n) => n * 2)],
    ['2024-03', late],
  ])
  const report = summarize(months, '2024-03')
  assert.equal(report.comparison.delta, -22)
  assert.equal(report.comparison.overlap, 100)
  assert.deepEqual(report.peaks, [22])
  report.counts[0] = 123
  report.comparison.counts[0] = 456
  assert.equal(months.get('2024-02')[0], 0)
  assert.equal(months.get('2024-03')[0], 0)
})
