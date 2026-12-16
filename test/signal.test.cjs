const test = require('node:test'),
  assert = require('node:assert/strict'),
  card = require('../signal.js')
const counts = [20, 14, 6, 2, 4, 3, 2, 1, 2, 2, 1, 1]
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
