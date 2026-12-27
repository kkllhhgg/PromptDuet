const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const sampler = require('../pages.cjs')

test('Pages bundles only local record tools, separate from the full studio', () => {
  const page = sampler()
  assert.doesNotMatch(page, /<script src=|<!-- (drawing|style|scripts) -->/)
  assert.match(page, /property="og:image"/)
  assert.match(page, /id="pressRoom"/)
  assert.match(page, /id="files"/)
  const full = fs.readFileSync('index.html', 'utf8')
  for (const module of ['awards', 'buddy', 'atlas', 'bluffroom', 'library', 'story']) {
    assert.ok(full.includes('src="' + module + '.js"'))
    assert.ok(!page.includes(fs.readFileSync(module + '.js', 'utf8').replace(/\r\n?/g, '\n').trim()))
  }
  assert.doesNotMatch(full, /web\/player|WEB SAMPLER/)
  const ids = Array.from(page.matchAll(/\sid="([\w-]+)"/g), match => match[1])
  assert.equal(ids.length, new Set(ids).size)
})
