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
