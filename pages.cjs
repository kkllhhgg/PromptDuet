// Build a self-contained site. Only the files listed here belong on gh-pages.
const fs = require('node:fs')
require('./build.cjs')
fs.mkdirSync('dist/pages', { recursive: true })
const page = fs.readFileSync('dist/PromptDuet.html', 'utf8')
const preview = `<meta property="og:title" content="PromptDuet — Your AI, on vinyl" />
  <meta property="og:description" content="Play 12 seconds of demo music, then turn your own AI chat activity into a record. No uploads." />
  <meta property="og:image" content="https://kkllhhgg.github.io/PromptDuet/sleeve.png" />
  <meta property="og:image:alt" content="A lavender PromptDuet sleeve and a black record with a pink label" />
  <meta name="twitter:card" content="summary_large_image" />`
fs.writeFileSync('dist/pages/index.html', page.replace('<title>', preview + '\n  <title>'))
fs.copyFileSync('docs/sleeve.png', 'dist/pages/sleeve.png')
fs.writeFileSync('dist/pages/.nojekyll', '')
