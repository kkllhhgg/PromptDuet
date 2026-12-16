// Musical characters, derived solely from the listener's own local time bins.
const Cast = (() => {
  const slots = ['00–06', '06–12', '12–18', '18–24']
  const leads = ['owl', 'finch', 'bear', 'fox']
  const ids = [...leads, 'rabbit', 'cat', 'jelly', 'egg']
  function identify(counts) {
    if (counts.length !== 12 || counts.some((n) => !Number.isSafeInteger(n) || n < 0))
      throw Error('counts')
    const total = counts.reduce((n, x) => n + x, 0)
    if (!total) throw Error('empty')
    const blocks = slots.map((_, i) => counts[3 * i] + counts[3 * i + 1] + counts[3 * i + 2])
    const [a, b] = [0, 1, 2, 3].sort((i, j) => blocks[j] - blocks[i])
    const peak = Math.max(...counts)
    // Compare raw proportions. Display rounding must never decide a character.
    const id =
      total < 12
        ? 'egg'
        : peak * 5 >= total * 3
          ? 'rabbit'
          : blocks[a] * 3 <= total
            ? 'jelly'
            : (blocks[a] - blocks[b]) * 20 <= total
              ? 'cat'
              : leads[a]
    return { id, total, blocks, first: a, second: b, peak }
  }
  return { ids, identify, slots }
})()
if (typeof module !== 'undefined') module.exports = Cast
