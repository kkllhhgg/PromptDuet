// Stage coordinates use a 380 x 240 world, independent of screen density.
const Stroll = (() => {
  const clamp = x => Math.max(84, Math.min(296, x))
  function start() {
    return {x:190, target:190, wait:2, step:0, facing:1, walking:false, manual:false}
  }
  function call(w, x) {
    w.target = clamp(x)
    w.manual = true
    w.wait = 0
  }
  function advance(w, dt, pace, random = Math.random) {
    const seconds = Math.min(.1, Math.max(dt, 0))
    w.walking = false
    if (pace === 'stay' && !w.manual) return
    w.wait -= seconds
    if (w.wait > 0) return
    if (w.manual && Math.abs(w.target - w.x) < .01) {
      w.manual = false
      w.wait = 2
      return
    }
    if (Math.abs(w.target - w.x) < .01) {
      w.target = w.x < 190 ? 225 + 70 * random() : 85 + 70 * random()
      w.manual = false
    }
    const distance = w.target - w.x
    const travel = Math.min(Math.abs(distance), seconds * ({slow:24, dash:85}[pace] || 47))
    w.facing = Math.sign(distance) || 1
    w.x += w.facing * travel
    w.step += travel / 6
    w.walking = true
    if (Math.abs(w.target - w.x) < .01) {
      w.wait = 1.8 + random() * 2.4
      w.manual = false
      w.walking = false
    }
  }
  return { start, call, advance }
})()
if (typeof module !== 'undefined') module.exports = Stroll
