const fs = require('node:fs')
const path = require('node:path')
const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8').replace(/\r\n?/g, '\n')

// Keep the sampler independent of the downloadable app. Share the actual drawing
// room, including its responsive styling, without modifying the offline artifact.
function sampler() {
  const studio = read('index.html')
  const room = studio.match(/<dialog id="pressRoom"[\s\S]*?<\/dialog>/)?.[0]
  const css = studio.match(/^    #pressRoom \{[\s\S]*?(?=  <\/style>)/m)?.[0]
  if (!room || !css || !css.includes('#pressPad') || css.includes('<')) {
    throw Error('Drawing room structure changed. Check the Pages sampler.')
  }
  const modules = ['core', 'archive', 'sound', 'cover', 'groove', 'press', 'web/sleeves', 'web/player']
  const scripts = modules.map(name => '<script>\n' + read(name + '.js') + '\n</script>').join('\n')
  const icon = require('./desktop/icon.cjs').toString('base64')
  return read('web/index.html')
    .replace('<!-- style -->', () => '<link rel="icon" href="data:image/x-icon;base64,' +
      icon + '">\n<style>\n' + read('web/style.css') + '\n' + css + '</style>')
    .replace('<!-- drawing -->', () => room.replace('<canvas id="pressArt"',
      '<a class="repo nudge" data-i="next" hidden></a>\n    <canvas id="pressArt"'))
    .replace('<!-- scripts -->', () => scripts)
}

if (require.main === module) {
  fs.mkdirSync('dist/pages', { recursive: true })
  fs.writeFileSync('dist/pages/index.html', sampler())
  fs.copyFileSync('docs/sleeve.png', 'dist/pages/sleeve.png')
  fs.writeFileSync('dist/pages/.nojekyll', '')
}
module.exports = sampler
