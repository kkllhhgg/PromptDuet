const test = require('node:test'),
  assert = require('node:assert/strict')
const { deal } = require('../bluff.js')
const chart = {
  total: 12,
  hour: [
    { id: 18, count: 6 },
    { id: 0, count: 6 },
  ],
  month: [
    { id: 1, count: 6 },
    { id: 7, count: 6 },
  ],
}
test('sparse records never get invented facts', () => assert.equal(deal({ total: 11 }, 'en'), null))
test('every ordering and lie position has exactly one false clue, even at 50%', () => {
  const truth = new Set([
    'At least half from 6 pm on',
    'Noon onward took at least half',
    'Jan–Jun had at least half',
    'I showed up in under 6 months',
    'I skipped a two-hour slot or more',
    'One 2h slot took 25% or more',
  ])
  for (let n = 0; n < 144; n++) {
    let k = n
    const rng = () => {
      const r = k % 2
      k >>= 1
      return r * 0.9
    }
    const seq = [
      rng(),
      rng(),
      rng(),
      (k % 3) / 3,
      (Math.floor(k / 3) % 2) / 2,
      Math.floor(k / 6) / 3,
    ]
    const q = deal(chart, 'en', () => seq.shift())
    assert.deepEqual(
      q.lines.map((x) => truth.has(x)),
      [0, 1, 2].map((i) => i !== q.lie),
    )
    assert.ok(truth.has(q.correction))
  }
})
test('quiz contains no source records and localizes the same round', () => {
  const q = deal({ ...chart, secret: 'private' }, 'zh', () => 0)
  assert.equal(q.lie, 0)
  assert.match(q.correction, /上半年/)
  assert.doesNotMatch(JSON.stringify(q), /private|count|month|hour/)
})
