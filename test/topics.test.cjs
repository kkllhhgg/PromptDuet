const { test } = require('node:test')
const assert = require('node:assert/strict')
const Topics = require('../topics.js')
test('one prompt contributes at most once to each topic and unordered pair', () => {
  const t = Topics.create()
  t.record('2026-01', 'AI AI 人工智能 python 代码 private-X')
  t.record('2026-01', 'mail chair')
  t.record('2026-02', 'Ｐｙｔｈｏｎ')
  const data = t.snapshot()
  assert.deepEqual(data.nodes, [
    { id: 1, count: 2 },
    { id: 0, count: 1 },
  ])
  assert.deepEqual(data.edges, [{ a: 0, b: 1, weight: 1 }])
  assert.equal(data.seen, 3)
  assert.equal(data.hits, 2)
  assert.doesNotMatch(JSON.stringify(data), /private/)
})
test('timeline excludes future activity including when no keywords matched yet', () => {
  const t = Topics.create()
  t.record('2026-02', '编程 音乐')
  t.record('2026-01', 'hello there')
  assert.deepEqual(t.dates(), ['2026-01', '2026-02'])
  assert.equal(t.snapshot('2026-01').nodes.length, 0)
  assert.equal(t.snapshot().edges.length, 1)
  assert.ok(Topics.demo().snapshot().nodes.length > 15)
})
test('all bilingual category names are distinct', () => {
  for (const lang of ['en', 'zh'])
    assert.equal(
      new Set(Array.from({ length: Topics.size }, (_, i) => Topics.label(i, lang))).size,
      Topics.size,
    )
})
