const fs = require('node:fs')
const read = (p) => fs.readFileSync(p, 'utf8')
const html = read('index.html').replace(
  /<script src="([\w.]+)"><\/script>/g,
  (_, p) => '<script>' + read(p) + '</script>',
)
if (html.includes('<script src=')) throw Error('unbundled')
fs.mkdirSync('dist', { recursive: true })
fs.writeFileSync('dist/PromptDuet.html', html)
