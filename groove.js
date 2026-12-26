const Groove = (() => {
  const presets = [
    [1, 0, 0, 7, 15, 11, 4, 5, 3, 1, 1, 0],
    [0, 0, 0, 2, 5, 4, 10, 15, 13, 4, 2, 1],
    [5, 2, 0, 1, 1, 3, 4, 6, 7, 10, 15, 12],
    [13, 15, 8, 1, 0, 1, 1, 2, 4, 3, 5, 9],
  ]
  function point(x, y) {
    const clamp = (v) => Math.max(0, Math.min(1, v))
    return { i: Math.min(11, Math.floor(clamp(x) * 12)), level: Math.round((1 - clamp(y)) * 15) }
  }
  function draw(bins, start, end) {
    const result = bins.slice()
    const distance = Math.abs(end.i - start.i)
    for (let n = 0; n < distance; n++) {
      result[start.i + n * Math.sign(end.i - start.i)] = Math.round(
        start.level + ((end.level - start.level) * n) / distance,
      )
    }
    result[end.i] = end.level
    return result
  }
  return { preset: (i) => presets[i].slice(), point, draw }
})()
if (typeof module !== 'undefined') module.exports = Groove
