// One symmetric band name for each unordered pair, including matching roles.
const Band = ((cast, lineup) => {
  const prefix = [
    ['Lunar', '月下'],
    ['Golden', '金色'],
    ['Velvet', '丝绒'],
    ['Neon', '霓虹'],
    ['Electric', '闪电'],
    ['Stereo', '双声'],
    ['Prism', '棱镜'],
    ['Pocket', '口袋'],
  ]
  const noun = [
    ['Echoes', '回响'],
    ['Chorus', '合唱团'],
    ['Thunder', '雷鸣'],
    ['Arcade', '街机'],
    ['Comets', '彗星'],
    ['Mixtape', '磁带'],
    ['Tides', '潮汐'],
    ['Orchestra', '乐团'],
  ]
  function create(a, b, lang) {
    const [i, j] = [cast.ids.indexOf(a), cast.ids.indexOf(b)].sort((x, y) => x - y)
    if (i < 0) throw Error('unknown performer')
    const zh = lang === 'zh'
    const name = zh ? prefix[i][1] + noun[j][1] : prefix[i][0] + ' ' + noun[j][0]
    const artists = [i, j].map((index) => lineup.member(cast.ids[index], lang))
    return { artists, name, number: 1 + i * 8 - (i * (i - 1)) / 2 + j - i }
  }
  return { create }
})(
  typeof module !== 'undefined' ? require('./cast.js') : Cast,
  typeof module !== 'undefined' ? require('./lineup.js') : Lineup,
)
if (typeof module !== 'undefined') module.exports = Band
