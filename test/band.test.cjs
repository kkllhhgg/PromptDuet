const { test } = require('node:test')
const assert = require('node:assert/strict')
const { ids } = require('../cast.js')
const Band = require('../band.js')
test('36 distinct bands, independent of who creates the poster first', () => {
  for (const lang of ['en', 'zh']) {
    const names = new Set(),
      numbers = new Set()
    for (const a of ids)
      for (const b of ids) {
        const result = Band.create(a, b, lang)
        assert.deepEqual(result, Band.create(b, a, lang))
        assert.equal(result.artists.length, 2)
        names.add(result.name)
        numbers.add(result.number)
      }
    assert.equal(names.size, 36)
    assert.deepEqual(
      [...numbers].sort((a, b) => a - b),
      Array.from({ length: 36 }, (_, i) => i + 1),
    )
  }
  assert.throws(() => Band.create('unknown', 'cat', 'en'), /unknown/)
})
