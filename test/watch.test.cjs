const test = require('node:test'),
  assert = require('node:assert/strict')
const watch = require('../watch.js')
test('watch never publishes a late read after unlink', async () => {
  let resolve
  const states = []
  const w = watch(
    async () => ({ added: 9 }),
    (s) => states.push(s),
  )
  const task = w.start({ handle: { getFile: () => new Promise((r) => (resolve = r)) } })
  w.stop()
  resolve({ size: 5 })
  await task
  assert.deepEqual(states, [])
})
test('watch stops on changed data or lost permission and retries partial writes', async () => {
  const states = []
  const base = { handle: { getFile: async () => ({ size: 5 }) } }
  let issue
  const w = watch(
    async () => {
      throw issue
    },
    (s) => states.push(s.status),
  )
  try {
    for (issue of [
      new SyntaxError(),
      new Error('changed'),
      new DOMException('permission', 'NotAllowedError'),
    ]) {
      await w.start(base)
      assert.equal(w.active(), issue instanceof SyntaxError)
    }
    assert.deepEqual(states, ['retry', 'changed', 'denied'])
  } finally {
    w.stop()
  }
})
test('watch reports a delta without retaining file contents or mutating the confirmed checkpoint', async () => {
  const states = []
  const base = { total: 2, handle: { getFile: async () => ({ size: 9 }) } }
  const w = watch(
    async () => ({ added: 3, lib: { private: true } }),
    (s) => states.push(s),
  )
  try {
    await w.start(base)
    assert.deepEqual(states, [{ status: 'ready', added: 3 }])
    assert.equal(base.total, 2)
  } finally {
    w.stop()
  }
})
