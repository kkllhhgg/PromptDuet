// Each pair is an exhaustive partition of observed counts. Only public labels leave this module.
const Bluff = (() => {
  function deal(chart, lang, random = Math.random) {
    if (chart.total < 12) return null
    const t = (en, zh) => (lang === 'zh' ? zh : en)
    const sum = (rows, match) => rows.reduce((n, r) => n + (match(r.id) ? r.count : 0), 0)
    const half = chart.total / 2
    const cards = [
      [
        sum(chart.hour, (h) => h >= 18) >= half,
        t('At least half from 6 pm on', '至少一半提问在 18 点及以后'),
        t('Under half from 6 pm on', '18 点及以后的提问不到一半'),
      ],
      [
        sum(chart.month, (m) => m <= 6) >= half,
        t('Jan–Jun had at least half', '上半年占了至少一半'),
        t('Jul–Dec had more than half', '下半年占了超过一半'),
      ],
      [
        chart.hour.length === 12,
        t('I hit every two-hour slot', '全部 12 个两小时时段都问过'),
        t('I skipped a two-hour slot or more', '有两小时时段从没问过'),
      ],
      [
        chart.month.length >= 6,
        t('I showed up in 6+ months', '至少 6 个月有提问'),
        t('I showed up in under 6 months', '有提问的月份不到 6 个'),
      ],
      [
        chart.hour[0].count * 4 >= chart.total,
        t('One 2h slot took 25% or more', '单个两小时时段占比达到 25%'),
        t('Every 2h slot was below 25%', '每个两小时时段占比都低于 25%'),
      ],
      [
        sum(chart.hour, (h) => h < 12) > half,
        t('Before noon took the majority', '中午 12 点前占了超过一半'),
        t('Noon onward took at least half', '中午 12 点起占了至少一半'),
      ],
    ]
    // One time-of-day clue per round so two clues cannot contradict one another.
    const pick = (pair) => pair[Math.floor(random() * pair.length)]
    const chosen = [
      pick([cards[0], cards[5]]),
      pick([cards[1], cards[3]]),
      pick([cards[2], cards[4]]),
    ]
    for (let i = 2; i > 0; i--) {
      const j = Math.floor(random() * (i + 1))
      ;[chosen[i], chosen[j]] = [chosen[j], chosen[i]]
    }
    const lie = pick([0, 1, 2])
    const truth = chosen.map(([v, a, b]) => (v ? a : b))
    const lines = chosen.map(([v, a, b], i) => (v !== (i === lie) ? a : b))
    return { lines, lie, correction: truth[lie] }
  }
  return { deal }
})()
if (typeof module !== 'undefined') module.exports = Bluff
