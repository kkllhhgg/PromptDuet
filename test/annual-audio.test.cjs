const { test } = require('node:test')
const assert = require('node:assert/strict')
const { yearly } = require('../core.js')
const Score = require('../sound.js')
const block = Score.rate * Score.duration * 4
const first = [5, ...Array(11).fill(0)]
const last = first.slice().reverse()
function checkPart(audio, index, a, b) {
  const start = 44 + block * index
  const part = Buffer.from(Score.wav(Score.mix(a, b)))
  assert.ok(audio.subarray(start + 600, start + block - 600).equals(part.subarray(644, -600)))
  assert.equal(audio.readInt32LE(start), 0)
  assert.equal(audio.readInt32LE(start + block - 4), 0)
}
test('full year soundtrack follows clock, calendar and endpoint duet in order', () => {
  const report = yearly(
    new Map([
      ['2025-08', first],
      ['2025-10', last],
    ]),
    '2025',
  )
  assert.deepEqual(report.monthBins, [0, 0, 0, 0, 0, 0, 0, 15, 0, 15, 0, 0])
  const wav = Buffer.from(Score.annual(report))
  assert.equal(wav.readUInt32LE(40), block * 3)
  checkPart(wav, 0, report.bins)
  checkPart(wav, 1, report.monthBins)
  checkPart(wav, 2, report.duet.start, report.duet.end)
})
test('a single observed month produces a 24-second score without an invented partner', () => {
  const report = yearly(new Map([['2026-03', last]]), '2026')
  const wav = Buffer.from(Score.annual(report))
  assert.equal(wav.length, 44 + 2 * block)
  checkPart(wav, 1, report.monthBins)
})
