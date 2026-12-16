const { test } = require('node:test')
const assert = require('node:assert/strict')
const { yearly } = require('../core.js')
const chapters = require('../story.js')
const notes = [...Array(11).fill(0), 1]
test('single prompt stories end with a solo and avoid a made-up comparison', () => {
  const report = yearly(new Map([['2024-09', notes]]), '2024')
  const en = chapters(report, 'en')
  assert.deepEqual(
    en.map((c) => c.value),
    ['1', '22:00–24:00', 'September'],
  )
  assert.match(en[1].caption, /^1 prompt /)
  assert.match(en[2].detail, /solo/)
  assert.match(chapters(report, 'zh')[2].detail, /独奏/)
})
test('both translations describe ties and the actual endpoint months', () => {
  const report = yearly(
    new Map([
      ['2025-05', notes],
      ['2025-11', notes.slice().reverse()],
    ]),
    '2025',
  )
  const en = chapters(report, 'en'),
    zh = chapters(report, 'zh')
  assert.match(en[1].detail, /2 tied/)
  assert.match(zh[1].title, /并列/)
  assert.match(en[1].title, /One of/)
  assert.match(zh[2].detail, /2 个月并列/)
  assert.match(en[3].caption, /May and November/)
  assert.match(zh[3].caption, /5 月与 11 月/)
  assert.equal(zh[3].value, '0%')
  assert.deepEqual(
    en.map((c) => c.id),
    zh.map((c) => c.id),
  )
})
