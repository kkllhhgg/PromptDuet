const Bond = (() => {
  const milestones = [0, 1, 3, 7, 14, 30]
  function day(d = new Date()) {
    return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate()
  }
  function fresh() {
    return { format: 'duet/buddy-1', days: 0, last: 0, stars: 0, win: 0 }
  }
  function visit(state, today = day(), won = false) {
    const next = { ...state }
    if (today > state.last) {
      next.days++
      next.last = today
    }
    if (won && today >= state.last && today > state.win) {
      next.stars++
      next.win = today
    }
    return next
  }
  function level(state) {
    return milestones.filter((x) => state.days >= x).length - 1
  }
  return { day, fresh, visit, level, milestones }
})()
if (typeof module !== 'undefined') module.exports = Bond
