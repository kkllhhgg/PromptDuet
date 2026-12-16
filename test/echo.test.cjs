const test = require('node:test'),
  assert = require('node:assert/strict'),
  game = require('../echo.js')
test('daily tune is repeatable across attempts and varies with date and role', () => {
  const song = game.phrase(20261130, 3)
  assert.deepEqual(song, game.phrase(20261130, 3))
  assert.notDeepEqual(song, game.phrase(20261201, 3))
  assert.notDeepEqual(song, game.phrase(20261130, 4))
  assert.ok(song.length === 4 && song.every((i) => i >= 0 && i < 4))
})
test('echo accepts an exact performance, with repeats but no trailing notes', () => {
  const song = [0, 2, 2, 1]
  assert.equal(game.match(song, [0, 2]), 'more')
  assert.equal(game.match(song, [0, 2, 1]), 'miss')
  assert.equal(game.match(song, song), 'win')
  assert.equal(game.match(song, [...song, 0]), 'miss')
})
