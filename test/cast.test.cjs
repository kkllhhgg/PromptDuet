const { test } = require('node:test')
const assert = require('node:assert/strict')
const { identify, ids } = require('../cast.js')
const { member, reason } = require('../lineup.js')
const blocks = (...values) => values.flatMap((n) => [n, n, n])
test('a short recording gets a starter instead of a habit claim', () => {
  const notes = Array(12).fill(0)
  assert.throws(() => identify(notes), /empty/)
  notes[0] = 11
  assert.equal(identify(notes).id, 'egg')
  notes[0]++
  assert.equal(identify(notes).id, 'rabbit')
  assert.throws(() => identify([-1, ...notes.slice(1)]), /counts/)
  assert.throws(() => identify([2]), /counts/)
})
test('all eight cast members are reachable, with no arbitrary tie breaker', () => {
  const examples = [
    [6, 2, 1, 1],
    [1, 6, 2, 1],
    [1, 2, 6, 1],
    [1, 2, 1, 6],
  ].map((v) => blocks(...v))
  examples.push(
    [18, 1, ...Array(10).fill(1)],
    blocks(5, 1, 5, 1),
    blocks(1, 1, 1, 1),
    blocks(1, 0, 0, 0),
  )
  assert.deepEqual(
    examples.map((x) => identify(x).id),
    ids,
  )
  for (const counts of examples) {
    const profile = identify(counts)
    for (const lang of ['en', 'zh']) {
      const artist = member(profile.id, lang)
      assert.ok(artist.name && artist.line)
      assert.match(artist.light, /^#[a-f0-9]{6}$/)
      assert.doesNotMatch(reason(profile, lang), /NaN|undefined/)
      assert.match(reason(profile, lang), lang === 'zh' ? /[\u4e00-\u9fa5]/ : /[a-z]/)
    }
  }
  for (const counts of examples.slice(0, -1)) {
    assert.equal(identify(counts).id, identify(counts.map((n) => n * 7)).id)
  }
})
test('raw boundaries at 60%, one third and a five point margin are inclusive', () => {
  const slot = (n) => identify([n, 100 - n, ...Array(10).fill(0)]).id
  assert.equal(slot(60), 'rabbit')
  assert.equal(slot(59), 'owl')
  assert.equal(identify(blocks(4, 4, 3, 1)).id, 'jelly')
  assert.equal(identify(blocks(8, 7, 3, 2)).id, 'cat')
  assert.equal(identify(blocks(80, 69, 31, 20)).id, 'owl')
})
