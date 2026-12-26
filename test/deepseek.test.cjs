const test = require('node:test')
const assert = require('node:assert/strict')
const Duet = require('../core.js')
const request = (content) => ({ type: 'REQUEST', content })
const message = (fragments, inserted_at = '2026-04-08T20:15:00') => ({
  message: { fragments, inserted_at },
})
const chat = (id, mapping) => ({ id, mapping: { root: { message: null }, ...mapping } })
test('DeepSeek counts each prompt node once, across siblings and conversation-scoped IDs', () => {
  const got = []
  const lib = Duet.library((month, text) => got.push([month, text]))
  const a = chat('one', {
    1: message([request('one'), { type: 'THINK', content: 'secret' }, request('two')]),
    2: message([{ type: 'RESPONSE', content: 'private' }]),
    3: message([request('three')]),
  })
  const b = chat('two', { 1: message([request('four')]) })
  lib.ingest(JSON.stringify([a, b, a]))
  assert.deepEqual(got, [
    ['2026-04', 'one two'],
    ['2026-04', 'three'],
    ['2026-04', 'four'],
  ])
  assert.equal(lib.days.get('2026-04-08'), 3)
  assert.equal(lib.months.get('2026-04')[10], 3)
  assert.deepEqual(lib.summary(), { skipped: 0, duplicates: 2 })
})
test('missing times, blank prompts, tool metadata and empty exports do not invent activity', () => {
  const lib = Duet.library()
  lib.ingest(
    JSON.stringify(
      chat('z', {
        1: message([request('one')], null),
        2: message([request(' ')]),
        3: message([{ type: 'FILE', content: 'name' }]),
        4: message([request('two')], 'invalid'),
        5: message([request('ok')]),
      }),
    ),
  )
  assert.equal(lib.summary().skipped, 2)
  assert.equal(lib.days.get('2026-04-08'), 1)
})
test('a ChatGPT selected path stays authoritative even with fragment-shaped extra nodes', () => {
  const lib = Duet.library()
  lib.ingest(
    JSON.stringify({
      ...chat('mixed', {
        1: message([request('hidden')]),
        2: { message: { author: { role: 'user' }, create_time: '2026-05-01T11:20:00' } },
      }),
      current_node: '2',
    }),
  )
  assert.deepEqual([...lib.days], [['2026-05-01', 1]])
})
