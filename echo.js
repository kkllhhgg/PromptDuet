const EchoGame = (() => {
  function phrase(day, role) {
    let seed = (day * 31 + role * 173) >>> 0
    return Array.from({ length: 4 }, () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
      return seed >>> 30
    })
  }
  function match(notes, attempt) {
    if (attempt.length > notes.length || attempt.some((n, i) => notes[i] !== n)) return 'miss'
    return attempt.length === notes.length ? 'win' : 'more'
  }
  return { phrase, match }
})()
if (typeof module !== 'undefined') module.exports = EchoGame
