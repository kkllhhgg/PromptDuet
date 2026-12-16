const test = require('node:test'),
  assert = require('node:assert/strict'),
  bond = require('../bond.js')
test('count active local days without penalizing gaps or clock rollback', () => {
  const start = bond.fresh(),
    a = bond.visit(start, 20261231),
    b = bond.visit(a, 20270101, true)
  assert.equal(bond.day(new Date(2027, 0, 1, 0, 1)), 20270101)
  assert.equal(start.days, 0)
  assert.deepEqual(bond.visit(b, 20261231, true), b)
  assert.deepEqual(bond.visit(b, 20270101, true), b)
  assert.equal(b.stars, 1)
  assert.equal(bond.level(bond.visit(b, 20270401)), 2)
  assert.equal(bond.level({ ...b, days: 400 }), 5)
})
test('petting and winning on the same day earn one day and one star', () => {
  const state = bond.visit(bond.visit(bond.fresh(), 20261130), 20261130, true)
  assert.equal(state.days, 1)
  assert.equal(state.stars, 1)
})
