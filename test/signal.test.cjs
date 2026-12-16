const test = require('node:test'),
  assert = require('node:assert/strict'),
  card = require('../signal.js')
const counts = [20, 14, 6, 2, 4, 3, 2, 1, 2, 2, 1, 1]
test('each role has a distinct record label in every palette', () => {
  const rows = [0, 3, 6, 9].map((start) =>
    Array.from({ length: 12 }, (_, i) => (i >= start && i < start + 3 ? 10 : 1)),
  )
  rows.push(
    [40, ...Array(11).fill(0)],
    rows[0].map((v, i) => v + rows[1][i]),
    Array(12).fill(2),
    [1, ...Array(11).fill(0)],
  )
  for (const theme of ['night', 'paper', 'pool']) {
    const marks = rows.map(
      (row) => card.render(row, { theme }).match(/translate\(126 126\)" d="(M[^"]+)"/)[1],
    )
    assert.equal(new Set(marks).size, 8)
  }
})
test('public signal omits private details and ignores arbitrary labels', () => {
  const a = card.describe(counts, { theme: '<script>', name: 'private' })
  assert.deepEqual(a, card.describe(counts.map((x) => x * 4)))
  assert.equal(a.levels, null)
  assert.equal(a.artist.id, 'owl')
  assert.deepEqual(card.describe(counts, { activity: true }).levels, [3, 1, 0, 0])
  assert.throws(() => card.describe(Array(12).fill(0)))
})
test('SVG is self-contained with an accessible static state', () => {
  const svg = card.render(counts, { lang: 'zh', demo: true })
  assert.match(svg, /月光鸮/)
  assert.match(svg, /prefers-reduced-motion/)
  assert.doesNotMatch(svg, /href=|<script|<foreignObject|00–06/)
  const still = card.render(counts, { motion: false, activity: true })
  assert.match(still, /00–06/)
  assert.doesNotMatch(still, /@keyframes|<style>|DEMO/)
})
