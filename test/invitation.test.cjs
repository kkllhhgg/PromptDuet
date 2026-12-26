const { test } = require('node:test')
const assert = require('node:assert/strict')
const invitation = require('../invitation.js')
const Band = require('../band.js')
const { ids } = require('../cast.js')
const { member } = require('../lineup.js')
test('all captions are short, localized and exclude private details', () => {
  for (const lang of ['zh', 'en'])
    for (const id of ids) {
      const artist = { ...member(id, lang), total: 145, why: '18:00', key: '2026-12', code: 'PD1-' }
      const band = Band.create(id, 'fox', lang)
      for (const pair of [null, band]) {
        const text = invitation(artist, pair, lang, true)
        assert.match(text, lang === 'zh' ? /^【演示】/ : /^\[Demo\]/)
        assert.ok(text.includes(artist.name))
        if (pair) assert.ok(text.includes(pair.name))
        assert.ok(text.endsWith('#PromptDuet https://kkllhhgg.github.io/PromptDuet/#persona'))
        assert.ok(text.length < 240)
        assert.doesNotMatch(text, /PD1-|2026|18:00|145/)
        assert.doesNotMatch(invitation(artist, pair, lang, false), /Demo|演示/)
      }
    }
})
