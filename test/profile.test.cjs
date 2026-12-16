const test = require('node:test'),
  assert = require('node:assert/strict')
const fs = require('node:fs'),
  path = require('node:path')
const generate = require('../profile.cjs'),
  card = require('../signal.js'),
  history = require('../history.js')
const { spawnSync } = require('node:child_process')
const early = [11, 11, 11, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  late = early.slice().reverse()
function fixture() {
  fs.mkdirSync('artifacts', { recursive: true })
  const cwd = fs.mkdtempSync('artifacts/fm-')
  const file = path.join(cwd, 'private.json')
  fs.writeFileSync(
    file,
    history.encode(
      new Map([
        ['2026-01', early],
        ['2026-04', late],
      ]),
    ),
  )
  return { file, cwd }
}
test('refresh uses the latest available period and the same renderer as the browser', async () => {
  const { file } = fixture()
  assert.equal(await generate([file]), card.render(late))
  assert.equal(await generate([file, 'all']), card.render(early.map((v, i) => v + late[i])))
  assert.equal(
    await generate([file, '2026-01', 'zh', 'pool', '--still', '--activity']),
    card.render(early, { lang: 'zh', theme: 'pool', motion: false, activity: true }),
  )
  await assert.rejects(generate([file, '2026-02']), /period/)
  await assert.rejects(generate([file, 'all', 'en', 'paper', '--activty']), /usage/)
})
test('CLI refreshes only the SVG and rejects corrupt input without echoing it', () => {
  const { cwd, file } = fixture()
  const run = () =>
    spawnSync(process.execPath, [require.resolve('../profile.cjs'), 'private.json'], {
      cwd,
      encoding: 'utf8',
    })
  assert.equal(run().status, 0)
  const out = path.join(cwd, 'dist/PromptDuet.fm.svg')
  assert.equal(fs.readFileSync(out, 'utf8'), card.render(late))
  fs.writeFileSync(file, history.encode(new Map([['2026-05', early]])))
  assert.equal(run().status, 0)
  assert.equal(fs.readFileSync(out, 'utf8'), card.render(early))
  fs.writeFileSync(file, 'private_marker_422')
  const error = run()
  assert.equal(error.status, 1)
  assert.doesNotMatch(error.stderr, /private_marker_422/)
  assert.equal(fs.readFileSync(out, 'utf8'), card.render(early))
})
