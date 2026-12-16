const { test } = require('node:test')
const assert = require('node:assert/strict')
const { project } = require('../sky.js')
test('stellar projection is deterministic, periodic and scales around the center', () => {
  for (let id = 0; id < 24; id++) {
    const a = project({ id }, 24, 0.4, 0.2, 1)
    const b = project({ id }, 24, 0.4 + 2 * Math.PI, 0.2, 2)
    assert.ok(Math.abs(b.x - 2 * a.x) < 1e-10)
    assert.ok(Math.abs(b.y - 2 * a.y) < 1e-10)
    assert.ok(a.depth >= -1 && a.depth <= 1)
    assert.ok(Math.hypot(a.x, a.y) < 1.07)
  }
})
