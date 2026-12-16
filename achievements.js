// Rebuild the collection from the current import. A missing month breaks a run.
const Achievements = ((cast) => {
  function collect(months) {
    const roster = new Set(),
      calendar = new Map()
    let last = -2,
      prev,
      before,
      run = 0,
      repeat = 0,
      longest = 0,
      steady = 0,
      encore = 0,
      seasons = 0,
      year = 0
    const timeline = []
    const badges = definitions.map(([key, goal]) => ({
      key,
      goal,
      count: 0,
      earned: false,
      month: null,
    }))
    for (const key of [...months.keys()].sort()) {
      const [y, m] = key.split('-').map(Number)
      const serial = y * 12 + m
      const joined = last + 1 === serial
      const { id } = cast.identify(months.get(key))
      timeline.push({ key, id })
      if (!calendar.has(y)) calendar.set(y, { quarters: new Set(), count: 0 })
      const stats = calendar.get(y)
      const quarters = stats.quarters
      year = Math.max(year, ++stats.count)
      quarters.add(Math.floor((m - 1) / 3))
      seasons = Math.max(seasons, quarters.size)
      run = joined ? run + 1 : 1
      longest = Math.max(run, longest)
      const role = id === 'egg' ? null : id
      if (role) roster.add(role)
      repeat = !role ? 0 : joined && prev === role ? repeat + 1 : 1
      steady = Math.max(steady, repeat)
      if (joined && role && prev && before === role && prev !== role) encore = 1
      before = joined ? prev : null
      prev = role
      last = serial
      const progress = {
        debut: 1,
        trio: longest,
        seasons,
        remix: roster.size,
        resident: steady,
        album: year,
        tour: calendar.size,
        encore,
      }
      for (const badge of badges) {
        if (badge.earned) continue
        badge.count = Math.min(progress[badge.key], badge.goal)
        if (badge.count === badge.goal) {
          badge.earned = true
          badge.month = key
        }
      }
    }
    return { timeline, badges }
  }
  const definitions = [
    ['debut', 1, 'First take', '初次登台', 'Record a month.', '有一个月的记录。'],
    [
      'trio',
      3,
      'Three tracks',
      '三连奏',
      'Three consecutive months, even across years.',
      '连续三个月有记录，可以跨年。',
    ],
    [
      'seasons',
      4,
      'Four seasons',
      '四季巡演',
      'All four quarters in one year.',
      '同一自然年的四个季度都有记录。',
    ],
    [
      'remix',
      3,
      'Shape shifter',
      '百变主唱',
      'Three different monthly roles, excluding Sound Egg.',
      '集齐三种月度角色，初音蛋除外。',
    ],
    [
      'resident',
      3,
      'Resident DJ',
      '驻场乐手',
      'The same role for three months in a row, excluding Sound Egg.',
      '连续三个月角色相同，初音蛋除外。',
    ],
    [
      'album',
      12,
      'Full album',
      '整张专辑',
      'All twelve months of one calendar year.',
      '同一自然年十二个月都有记录。',
    ],
    ['tour', 2, 'World tour', '跨年巡演', 'Activity in two different years.', '两个不同年份都有记录。'],
    [
      'encore',
      1,
      'Encore!',
      '返场彩蛋',
      'Three consecutive months in an A–B–A pattern, excluding Sound Egg.',
      '连续三个月角色先变再回到原点，初音蛋除外。',
    ],
  ]
  function describe(badge, lang) {
    const d = definitions.find(([key]) => key === badge.key)
    const zh = lang === 'zh'
    if (badge.key === 'encore' && !badge.earned)
      return zh
        ? ['隐藏曲目', '提示：连续三个月，熟悉的旋律再次响起。']
        : ['Secret track', 'Hint: three months in a row. A familiar sound returns.']
    return [d[zh ? 3 : 2], d[zh ? 5 : 4]]
  }
  return { collect, describe }
})(typeof module !== 'undefined' ? require('./cast.js') : Cast)
if (typeof module !== 'undefined') module.exports = Achievements
