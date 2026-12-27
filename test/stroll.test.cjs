const test = require('node:test')
const assert = require('node:assert/strict')
const walk = require('../stroll.js')
test('paws stay inside the stage and do not jump after a suspended frame', () => {
  const w = walk.start()
  walk.call(w, 900)
  walk.advance(w, 300, 'dash')
  assert.equal(w.x,198.5)
  let min = 190, max = 190
  for (let i=0; i<700; i++) {
    walk.advance(w, .05, 'wander', () => .9)
    min = Math.min(w.x, min)
    max = Math.max(w.x, max)
  }
  assert.ok(min >= 84 && min < 175 && max === 296)
})
test('a parked pet can be called to a point then stays there', () => {
  const w = walk.start()
  walk.call(w,-22)
  for(let i=0;i<200;i++) walk.advance(w,.05,'stay')
  assert.equal(w.x,84)
  assert.equal(w.walking,false)
})
