const { test } = require('node:test')
const assert = require('node:assert/strict')
const History = require('../history.js')
test('incremental import keeps overlapping months intact and is idempotent', () => {
  const make = (m, n) => ({
    months: new Map([[m, [n, ...Array(11).fill(0)]]]),
    days: new Map([[m + '-01', n]]),
  })
  const original = make('2025-12', 3)
  const incoming = History.append(make('2025-12', 100), make('2026-01', 8))
  const result = History.append(original, incoming)
  assert.equal(result.skipped, 1)
  assert.deepEqual(result.added, ['2026-01'])
  assert.equal(result.days.get('2025-12-01'), 3)
  assert.equal(result.months.get('2025-12')[0], 3)
  assert.equal(result.days.get('2026-01-01'), 8)
  assert.equal(original.months.size, 1)
  assert.equal(History.append(result, incoming).added.length, 0)
  assert.equal(History.append({ ...original, days: new Map() }, incoming).days.size, 0)
})
test('daily backup is optional and must reconcile exactly to every recorded month', async () => {
  const months = new Map([['2024-02', Array(12).fill(1)]])
  const days = new Map([['2024-02-29', 12]])
  const regular = await History.restore(new Blob([History.encode(months)]))
  assert.equal(regular.days.size, 0)
  const raw = History.withDays(months, days)
  assert.deepEqual(await History.restore(new Blob([raw])), { months, days })
  for (const rows of [
    [],
    [['2024-02-30', 12]],
    [['2024-02-29', 11]],
    [
      ['2024-02-01', 6],
      ['2024-02-01', 6],
    ],
    [['2024-03-01', 12]],
  ]) {
    await assert.rejects(History.restore(new Blob([JSON.stringify({ ...JSON.parse(raw), days: rows })])))
  }
})
const { library, yearly } = require('../core.js')
const { collect } = require('../achievements.js')
const row = Array(12).fill(3)
const file = (months) => new Blob([JSON.stringify({ format: 'promptduet/months-v1', months })])
test('a portable import reproduces all badges and annual counts with no raw text or IDs', async () => {
  const lib = library()
  lib.ingest(
    JSON.stringify(
      [12, 3, 2, 1].map((m) => ({
        type: 'event_msg',
        timestamp: new Date(2026, m - 1, 2, 14).toISOString(),
        payload: { type: 'user_message', id: 'secret-' + m, message: 'private message' },
      })),
    ),
  )
  const saved = History.encode(lib.months)
  assert.doesNotMatch(saved, /private|secret|2026-12-02/)
  assert.deepEqual(Object.keys(JSON.parse(saved)), ['format', 'months'])
  const restored = await History.read(new Blob([saved]))
  assert.deepEqual(collect(restored), collect(lib.months))
  assert.deepEqual(yearly(restored, '2026'), yearly(lib.months, '2026'))
  assert.equal(History.encode(restored), saved)
})
test('invalid rows cannot produce a partially restored library', async () => {
  const valid = ['2025-01', row]
  for (const bad of [
    valid,
    ['2025-00', row],
    ['2025-13', row],
    ['2101-01', row],
    ['2026-01', Array(12).fill(0)],
    ['2026-01', [1]],
    ['2026-01', [...row, 4]],
    ...[-1, 1.2, '2', Number.MAX_SAFE_INTEGER].map((v) => ['2026-01', [v, ...row.slice(1)]]),
  ]) {
    await assert.rejects(History.read(file([valid, bad])))
  }
  await assert.rejects(History.read(file([])))
  await assert.rejects(History.read(new Blob(['{"format":"other","months":[]}'])))
  await assert.rejects(History.read(new Blob(['{'])))
  await assert.rejects(
    History.read({ size: 300000, text: () => assert.fail('read oversized file') }),
    /size/,
  )
})
test('a complete calendar of supported years fits the file limit', async () => {
  const all = new Map()
  for (let y = 2000; y <= 2100; y++)
    for (let m = 1; m <= 12; m++) all.set(y + '-' + String(m).padStart(2, '0'), row)
  assert.deepEqual(await History.read(new Blob([History.encode(all)])), all)
})
