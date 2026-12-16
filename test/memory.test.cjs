const test = require('node:test'),
  assert = require('node:assert/strict'),
  save = require('../memory.js'),
  bond = require('../bond.js')
test('private progress round trips and can be forgotten without other storage changes', () => {
  const store = new Map([['other', 'x']])
  const api = {
    getItem: (k) => store.get(k) ?? null,
    setItem: (k, v) => store.set(k, v),
    removeItem: (k) => store.delete(k),
  }
  assert.equal(save.load(api), null)
  const current = bond.visit(bond.fresh(), 20260228, true)
  save.save(api, current)
  assert.deepEqual(save.load(api), current)
  save.save(api, null)
  assert.deepEqual([...store], [['other', 'x']])
})
test('invalid dates, extra data and impossible rewards never enter progress', () => {
  const data = bond.visit(bond.fresh(), 20260701)
  for (const change of [
    { last: 20260229 },
    { last: 0 },
    { stars: 2 },
    { days: -2 },
    { message: 'private' },
    { format: 'wrong' },
  ]) {
    assert.throws(() => save.parse(JSON.stringify({ ...data, ...change })))
  }
  assert.throws(() => save.parse(' '.repeat(513)))
})
