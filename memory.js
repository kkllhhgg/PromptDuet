const BuddySave = ((bond) => {
  const key = 'PromptDuet.buddy.v1'
  function parse(text) {
    if (typeof text !== 'string' || text.length > 512) throw Error('size')
    const data = JSON.parse(text),
      blank = bond.fresh()
    if (data?.format !== blank.format || Object.keys(data).length !== Object.keys(blank).length)
      throw Error('format')
    const { days, last, stars, win } = data
    for (const n of [days, last, stars, win])
      if (!Number.isSafeInteger(n) || n < 0) throw Error('number')
    for (const d of [last, win]) {
      if (!d) continue
      const date = new Date(Math.floor(d / 10000), (Math.floor(d / 100) % 100) - 1, d % 100)
      if (d < 20000101 || d > 99991231 || bond.day(date) !== d) throw Error('date')
    }
    if (days > 3000000 || stars > days || win > last || !!days !== !!last || !!stars !== !!win)
      throw Error('totals')
    return { format: blank.format, days, last, stars, win }
  }
  function load(store) {
    const raw = store.getItem(key)
    return raw === null ? null : parse(raw)
  }
  function save(store, state) {
    if (state === null) store.removeItem(key)
    else store.setItem(key, JSON.stringify(parse(JSON.stringify(state))))
  }
  return { parse, load, save }
})(typeof module === 'undefined' ? Bond : require('./bond.js'))
if (typeof module !== 'undefined') module.exports = BuddySave
