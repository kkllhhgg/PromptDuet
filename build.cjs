const fs = require('node:fs')
const { createHash } = require('node:crypto')
// Normalize Windows checkouts so the downloadable file has one reproducible digest.
const read = (p) => fs.readFileSync(p, 'utf8').replace(/\r\n?/g, '\n')
const html = read('index.html')
  .replace(
    '<title>',
    '<link rel="icon" href="data:image/x-icon;base64,' +
      require('./desktop/icon.cjs').toString('base64') +
      '"><title>',
  )
  .replace(/<script src="([\w.]+)"><\/script>/g, (_, p) => '<script>' + read(p) + '</script>')
if (html.includes('<script src=')) throw Error('unbundled')
fs.mkdirSync('dist', { recursive: true })
fs.writeFileSync('dist/PromptDuet.html', html)
const sha256 = createHash('sha256').update(html).digest('hex')
fs.writeFileSync('dist/SHA256SUMS.txt', sha256 + '  PromptDuet.html\n')
