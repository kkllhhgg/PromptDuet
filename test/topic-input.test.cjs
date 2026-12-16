const { test } = require('node:test')
const assert = require('node:assert/strict')
const { library } = require('../core.js')
test('only accepted human text reaches the optional topic callback across four formats', () => {
  const seen = []
  const lib = library((month, text) => seen.push([month, text]))
  const t = '2026-06-12T12:00:00Z'
  const msg = {
    id: 'a',
    create_time: Date.parse(t) / 1000,
    author: { role: 'user' },
    content: { parts: ['a', 'b', { type: 'image', text: 'hidden' }] },
  }
  const items = [
    { mapping: { a: { message: msg }, b: { message: { ...msg, id: 'b' } } }, current_node: 'a' },
    {
      chat_messages: [
        { sender: 'human', uuid: 'b', created_at: t, text: 'c' },
        { sender: 'assistant', text: 'ignore' },
      ],
    },
    { type: 'event_msg', timestamp: t, payload: { type: 'user_message', id: 'c', message: 'd' } },
    {
      type: 'user',
      uuid: 'd',
      timestamp: t,
      message: { role: 'user', content: [{ type: 'text', text: 'e' }] },
    },
    {
      type: 'user',
      uuid: 'e',
      timestamp: t,
      message: { role: 'user', content: [{ type: 'tool_result', text: 'ignore' }] },
    },
  ]
  const raw = JSON.stringify(items)
  lib.ingest(raw)
  lib.ingest(raw)
  assert.deepEqual(
    seen,
    ['a b', 'c', 'd', 'e'].map((text) => ['2026-06', text]),
  )
  const plain = library()
  plain.ingest(raw)
  assert.deepEqual(plain.months, lib.months)
})
