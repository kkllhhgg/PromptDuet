// Build a self-contained site. Only the files listed here belong on gh-pages.
const fs = require('node:fs')
require('./build.cjs')
fs.mkdirSync('dist/pages', { recursive: true })
fs.copyFileSync('dist/PromptDuet.html', 'dist/pages/index.html')
fs.writeFileSync('dist/pages/.nojekyll', '')
