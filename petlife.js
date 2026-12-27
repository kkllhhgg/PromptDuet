// A day's first pat, snack and game each count once. Time away costs nothing.
const PetLife = ((bond) => {
  const thresholds = [0, 8, 14, 22, 42, 84, 168]
  const actions = ['pat', 'feed', 'ball']
  const xp = s => s.days * 5 + s.stars * 4 + s.care * 3
  const level = s => thresholds.filter(min => xp(s) >= min).length
  const format = 'duet/buddy-2'
  const side = 128
  const options = {
    kind: ['auto', 'owl', 'finch', 'bear', 'fox', 'rabbit', 'cat', 'jelly', 'egg', 'custom'],
    hat: ['none', 'sprout', 'bow', 'beret', 'crown', 'halo'],
    coat: ['none', 'mint', 'sunset', 'sailor', 'velvet'],
    scene: ['roof', 'peach', 'lagoon', 'aurora'],
    eyes: ['classic', 'spark', 'smile'],
    pace: ['wander', 'dash', 'slow', 'stay'],
  }
  const gates = {
    bow: 2, beret: 2, mint: 2, sunset: 2, spark: 2, smile: 2,
    peach: 3, lagoon: 3, color: 3, custom: 4, sailor: 4,
    crown: 5, aurora: 5, velvet: 6, halo: 7,
  }
  function fresh(legacy = bond.fresh()) {
    return { ...legacy, format, care: 0, done: 0, shows: 0, snack: 0, name: '', line: '', image: '',
      color: '', ...Object.fromEntries(Object.entries(options).map(([k, values]) => [k, values[0]])) }
  }
  function today(s, date = bond.day()) {
    return date === s.last ? s.done : 0
  }
  function interact(s, action, date = bond.day(), food = 0) {
    if (date < s.last) return s
    const next = bond.visit(s, date, action === 'echo')
    if (date !== s.last) next.done = next.snack = 0
    if (action === 'echo') return next
    const i = actions.indexOf(action)
    if (i < 0) throw Error('action')
    if (action === 'feed') {
      if (![0, 1, 2].includes(food)) throw Error('snack')
      next.snack = food
    }
    if (!(next.done & (1 << i))) {
      next.care++
      next.done |= 1 << i
      if (next.done === 7) next.shows++
    }
    return next
  }
  // Only fixed-size raw RGBA samples, never a path, arbitrary image file or URL.
  function validate(data) {
    if (Object.keys(data).length !== Object.keys(fresh()).length) throw Error('keys')
    const {care, done, days, snack, name, line, image, color} = data
    if (![care, done, snack].every(Number.isSafeInteger) || done < 0 || done > 7 ||
        snack < 0 || snack > 2 || (snack && !(done & 2))) throw Error('activity')
    const count = actions.filter((_, i) => done & (1 << i)).length
    if (!Number.isSafeInteger(data.shows) || data.shows < (done === 7 ? 1 : 0) ||
        data.shows * 3 > care || data.shows > days || care > days*2 + data.shows)
      throw Error('shows')
    if (care < count || care > count + Math.max(0, days - 1) * 3 || (!days && done)) throw Error('care')
    const rank = level(data)
    for (const [k, values] of Object.entries(options)) {
      if (!values.includes(data[k]) || gates[data[k]] > rank) throw Error('option')
    }
    const text = (v, n) => typeof v === 'string' && v.length <= n && !/[\x00-\x1f\x7f]/.test(v)
    if (!text(name, 16) || !text(line, 48)) throw Error('label')
    if (color !== '' && (rank < gates.color || typeof color !== 'string' || !/^#[0-9a-f]{6}$/i.test(color))) throw Error('color')
    if (image !== '' && (rank < gates.custom || typeof image !== 'string' ||
        image.length !== Math.ceil(side * side * 4 / 3) * 4 || !/^[A-Za-z0-9+/]+==$/.test(image))) throw Error('image')
    if (!image && data.kind === 'custom') throw Error('missing')
    return data
  }
  return { format, side, thresholds, options, gates, fresh, today, interact, validate, level, xp }
})(typeof module === 'undefined' ? Bond : require('./bond.js'))
if (typeof module !== 'undefined') module.exports = PetLife
