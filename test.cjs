const { test } = require('node:test'),
  assert = require('node:assert/strict')
const D = require('./core.js'),
  S = require('./sound.js')
const now = '2026-08-15T14:00:00.000Z'
const a = D.quantize([2, 3, 4, 5, 1, 0, 0, 0, 0, 1, 2, 5]),
  b = a.toReversed()
test('Codex event stream ignores duplicate-format response items', () => {
  const lib = D.library()
  lib.ingest(
    [
      JSON.stringify({ type: 'event_msg', payload: { type: 'user_message' }, timestamp: now }),
      '{bad',
      JSON.stringify({ type: 'response_item', payload: { role: 'user' }, timestamp: now }),
    ].join('\n'),
  )
  assert.equal(D.sum(D.aggregate(lib.months)), 1)
  assert.equal(lib.summary().skipped, 1)
})
test('Claude Code excludes tools and metadata and counts duplicate IDs once', () => {
  const r = {
    type: 'user',
    uuid: 'abc',
    timestamp: now,
    message: { role: 'user', content: 'Private phrase' },
  }
  const l = D.library()
  l.ingest(
    JSON.stringify([
      r,
      r,
      { ...r, uuid: 'd', isMeta: true },
      { ...r, uuid: 'z', message: { role: 'user', content: [{ type: 'tool_result' }] } },
    ]),
  )
  assert.equal(D.sum(D.aggregate(l.months)), 1)
  assert.equal(l.summary().duplicates, 1)
})
test('current ChatGPT branch, hidden messages and Claude exports', () => {
  const m = { message: { author: { role: 'user' }, create_time: Date.parse(now) / 1000 } }
  const l = D.library()
  l.ingest(
    JSON.stringify([
      {
        mapping: {
          old: m,
          h: { message: { ...m.message, metadata: { is_visually_hidden_from_conversation: true } } },
          last: { ...m, parent: 'h' },
        },
        current_node: 'last',
      },
      {
        chat_messages: [
          { sender: 'human', created_at: now },
          { sender: 'assistant', created_at: now },
        ],
      },
    ]),
  )
  assert.equal(D.sum(D.aggregate(l.months, '2026-08')), 2)
  assert.equal(D.sum(D.aggregate(l.months, '2025')), 0)
  assert.equal(D.previous('2026-01'), '2025-12')
})
test('share code is unchanged when counts double and checks transcription errors', () => {
  const code = D.encode(a)
  assert.deepEqual(D.decode(code), a)
  assert.equal(D.encode(D.quantize(a.map((x) => 2 * x))), code)
  assert.throws(() => D.decode(code.slice(0, -1) + 'Z'))
  assert.throws(() => D.decode('PD1-FFFFFFFFFFFF-00'))
  assert.throws(() => D.quantize(Array(12).fill(0)))
})
test('overlap is symmetric, bounded and respects disjoint distributions', () => {
  assert.equal(D.overlap(a, a), 100)
  assert.equal(D.overlap(a, b), D.overlap(b, a))
  assert.equal(D.overlap([0, 1], [1, 0]), 0)
})
test('deterministic audio, stereo WAV, and second voice actually changes samples', () => {
  const x = S.mix(a, b),
    y = S.mix(a, null)
  assert.deepEqual(x[1], S.mix(a, b)[1])
  assert.notDeepEqual(x[0], y[0])
  assert.ok(x.every((ch) => ch.every((v) => Math.abs(v) < 1)))
  const wav = Buffer.from(S.wav(x))
  assert.equal(wav.readUInt16LE(22), 2)
  assert.equal(wav.readUInt32LE(24), S.rate)
  assert.equal(wav.length, S.rate * 12 * 4 + 44)
})
