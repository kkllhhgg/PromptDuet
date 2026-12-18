const { test } = require('node:test')
const assert = require('node:assert/strict')
const { execFileSync } = require('node:child_process')
const { createHash } = require('node:crypto')
const { readFileSync } = require('node:fs')
const { Script } = require('node:vm')

test('studio and dialog controls have unique element IDs', () => {
  const html = readFileSync('index.html', 'utf8')
  const seen = new Set()
  for (const [, id] of html.matchAll(/\sid="([^"]+)"/g)) {
    assert.ok(!seen.has(id), 'Duplicate ID: ' + id)
    seen.add(id)
  }
  assert.ok(seen.has('deckTrack') && seen.has('track'))
})

test('portable HTML embeds every script and reproduces its checksum', () => {
  const build = () => {
    execFileSync(process.execPath, ['build.cjs'])
    return readFileSync('dist/PromptDuet.html', 'utf8')
  }
  const html = build()
  assert.ok(
    html.includes('data:image/x-icon;base64,' + require('../desktop/icon.cjs').toString('base64')),
  )
  assert.equal(build(), html)
  const icon='<link rel="icon" href="data:image/x-icon;base64,'+require('../desktop/icon.cjs').toString('base64')+'">'
  assert.ok(html.includes(icon))
  assert.doesNotMatch(html.replace(icon,''), /\r|<script\b[^>]*\bsrc\s*=|<link\b[^>]*\bhref\s*=|@import\s/i)
  const source = readFileSync('index.html', 'utf8')
  const modules = Array.from(source.matchAll(/<script src="([\w.]+)">/g), ([, file]) => file)
  assert.ok(modules.includes('app.js'))
  for (const name of modules) {
    assert.ok(html.includes(readFileSync(name, 'utf8').replace(/\r\n?/g, '\n')), name)
  }
  const scripts = Array.from(html.matchAll(/<script>([\s\S]*?)<\/script>/g), ([, js]) => js)
  assert.equal(scripts.length, modules.length)
  assert.doesNotThrow(() => new Script(scripts.join('\n')))
  const digest = createHash('sha256').update(html).digest('hex')
  assert.equal(readFileSync('dist/SHA256SUMS.txt', 'utf8'), digest + '  PromptDuet.html\n')
})
