const { test } = require('node:test')
const assert = require('node:assert/strict')
const { collect, describe } = require('../achievements.js')
test('the first qualifying month survives later repetitions and unordered imports', () => {
  const rows = [1, 2, 3, 4, 5].map((n) => ['2026-0' + n, month(n % 2)]).reverse()
  assert.equal(badge(rows, 'encore').month, '2026-03')
  assert.equal(badge(rows, 'tour').month, null)
  assert.equal(badge(rows, 'debut').month, '2026-01')
})
const month = (i) => Array.from({ length: 12 }, (_, j) => (Math.floor(j / 3) === i ? 7 : 0))
const badge = (entries, key) => collect(new Map(entries)).badges.find((b) => b.key === key)
test('a year boundary preserves consecutive months but never pools annual totals or quarters', () => {
  const rows = Array.from({ length: 12 }, (_, i) => [
    (i < 6 ? '2024' : '2025') + '-' + String(((i + 6) % 12) + 1).padStart(2, '0'),
    month(1),
  ]).reverse()
  assert.equal(badge(rows, 'album').count, 6)
  assert.equal(badge(rows, 'seasons').count, 2)
  assert.ok(badge(rows, 'resident').earned && badge(rows, 'tour').earned)
  assert.ok(badge(rows, 'trio').earned)
  assert.equal(badge(rows, 'remix').count, 1)
  assert.equal(collect(new Map(rows)).timeline[0].key, '2024-07')
})
test('a full year earns the album and a changing cast earns the remix', () => {
  const rows = Array.from({ length: 12 }, (_, i) => [
    '2024-' + String(i + 1).padStart(2, '0'),
    month(i % 4),
  ])
  for (const id of ['debut', 'trio', 'seasons', 'album', 'remix']) assert.ok(badge(rows, id).earned)
  for (const id of ['tour', 'resident', 'encore']) assert.ok(!badge(rows, id).earned)
})
test('hidden encore requires three adjacent non-starter roles with a change and a return', () => {
  const rows = [
    ['2024-12', month(1)],
    ['2025-01', month(0)],
    ['2025-02', month(1)],
  ]
  assert.equal(describe(badge(rows, 'encore'), 'zh')[0], '返场彩蛋')
  rows[1][1] = [1, ...Array(11).fill(0)]
  assert.equal(describe(badge(rows, 'encore'), 'en')[0], 'Secret track')
  rows[1][1] = month(0)
  rows[0][0] = '2024-11'
  assert.equal(badge(rows, 'encore').earned, false)
  assert.equal(badge(rows, 'trio').count, 2)
})
test('resetting to an empty library retains no collection', () => {
  for (const badge of collect(new Map()).badges) {
    assert.equal(badge.count, 0)
    assert.equal(badge.earned, false)
    for (const language of ['zh', 'en']) assert.ok(describe(badge, language).every(Boolean))
  }
})
