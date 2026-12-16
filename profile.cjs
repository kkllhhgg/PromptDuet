// Local-only build step. Keep the private library outside any public checkout.
const fs = require('node:fs')
const history = require('./history.js')
const card = require('./signal.js')
const duet = require('./core.js')
const usage =
  'node profile.cjs LIBRARY.json [latest|all|YYYY-MM] [en|zh] [night|paper|pool] [--still] [--activity]'
async function generate([file, period = 'latest', lang = 'en', theme = 'night', ...flags]) {
  if (
    !file ||
    !file.endsWith('.json') ||
    !['en', 'zh'].includes(lang) ||
    !['night', 'paper', 'pool'].includes(theme) ||
    flags.some((f) => !['--still', '--activity'].includes(f))
  )
    throw Error('usage')
  const { size } = fs.statSync(file)
  const { months } = await history.restore({ size, text: () => fs.promises.readFile(file, 'utf8') })
  const key = period === 'latest' ? [...months.keys()].sort().at(-1) : period
  if (key !== 'all' && !months.has(key)) throw Error('period')
  return card.render(duet.aggregate(months, key === 'all' ? '' : key), {
    theme,
    lang,
    motion: !flags.includes('--still'),
    activity: flags.includes('--activity'),
  })
}
if (require.main === module) {
  if (process.argv[2] === '--help') console.log(usage)
  else
    generate(process.argv.slice(2))
      .then((svg) => {
        fs.mkdirSync('dist', { recursive: true })
        fs.writeFileSync('dist/PromptDuet.fm.svg', svg)
        console.log('dist/PromptDuet.fm.svg')
      })
      .catch((err) => {
        console.error(usage)
        console.error(
          err.message === 'period'
            ? 'Month unavailable / 该月份没有记录'
            : 'Check library, arguments and output directory / 请检查资料库、参数与输出目录',
        )
        process.exitCode = 1
      })
}
module.exports = generate
