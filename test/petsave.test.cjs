const test = require('node:test')
const assert = require('node:assert/strict')
const save = require('../memory.js')
const pet = require('../petlife.js')
const bond = require('../bond.js')
const read = v => save.parse(JSON.stringify(v))
const legacy = {...bond.fresh(), days:10, last:20261101, stars:1, win:20261101}
const custom = {...save.upgrade(read(legacy)), name:'桃子', kind:'custom', color:'#aecfee',
  image:Buffer.alloc(pet.side ** 2 * 4, 255).toString('base64')}
test('v1 saves upgrade on use, v2 restores raw pixels and settings', () => {
  assert.equal(custom.stars,1)
  assert.equal(custom.days,10)
  assert.ok(Buffer.byteLength(JSON.stringify(custom)) <= save.limit)
  assert.deepEqual(save.upgrade(read(custom)),custom)
})
test('reject locked selections, opaque payloads and inconsistent activity', () => {
  for (const edit of [{days:1},{image:'https://example.com'},{image:''},{image:'X'.repeat(custom.image.length)},
    {coat:'missing'},{name:'a'.repeat(17)},{other:1},{pace:null},{care:31},{done:3},{color:'#fff'},{snack:1}])
    assert.throws(()=>read({...custom,...edit}))
  for (const key of ['color','line','name','image','care','hat']) {
    const copy = {...custom}
    delete copy[key]
    assert.throws(()=>read({...copy,other:1}))
  }
  assert.throws(()=>read({...pet.fresh(),hat:'crown'}))
})
