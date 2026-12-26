const { test } = require('node:test'),
  assert = require('node:assert/strict')
const g = require('../groove.js'),
  duet = require('../core.js')
test('pointer coordinates clamp at every pad edge', () => {
  assert.deepEqual(g.point(-1, 2), { i: 0, level: 0 })
  assert.deepEqual(g.point(1, -2), { i: 11, level: 15 })
  assert.deepEqual(g.point(0.5, 0.5), { i: 6, level: 8 })
})
test('a fast stroke fills every skipped column in either direction', () => {
  const zeros = Array(12).fill(0)
  const a = { i: 3, level: 2 },
    b = { i: 6, level: 14 }
  assert.deepEqual(g.draw(zeros, a, b), g.draw(zeros, b, a))
  assert.deepEqual(g.draw(zeros, a, b).slice(3, 7), [2, 6, 10, 14])
  assert.deepEqual(g.draw(zeros, a, { i: 3, level: 13 })[3], 13)
  assert.equal(duet.sum(zeros), 0)
})
test('presets are independent and round trip through duet codes', () => {
  for (let i = 0; i < 4; i++) {
    const original = g.preset(i)
    assert.deepEqual(duet.decode(duet.encode(original)), original)
    original.fill(0)
    assert.equal(Math.max(...g.preset(i)), 15)
  }
})
