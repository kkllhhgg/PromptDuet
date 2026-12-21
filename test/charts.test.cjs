const test = require('node:test'),
  assert = require('node:assert/strict')
const charts = require('../charts.js')
const bins = (a, b = 0) => [a, b, ...Array(10).fill(0)]
const data = new Map([
  ['2026-12', bins(3)],
  ['2026-02', bins(2, 1)],
  ['2026-07', bins(1)],
  ['2025-10', bins(99)],
])
test('personal charts isolate years, omit gaps and rank ties 1,1,3 chronologically', () => {
  const result = charts.build(data, new Map(), '2026')
  assert.deepEqual(
    result.month.map((x) => [x.place, x.id, x.tie]),
    [
      [1, 2, true],
      [1, 12, true],
      [3, 7, false],
    ],
  )
  assert.equal(result.total, 7)
  assert.deepEqual(
    result.hour.map((x) => x.count),
    [6, 1],
  )
  assert.deepEqual(result.day, [])
  assert.throws(() => charts.build(data, new Map(), '2024'))
})
test('days must cover the year before they can compete', () => {
  const days = new Map([
    ['2026-12-03', 3],
    ['2026-02-28', 3],
    ['2025-10-01', 99],
  ])
  assert.deepEqual(charts.build(data, days, '2026').day, [])
  days.set('2026-07-01', 1)
  assert.equal(charts.build(data, days, '2026').day[0].id, '2026-02-28')
})
