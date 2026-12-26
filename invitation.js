// Construct captions from display labels only. No period, badge history or private explanation.
function invitation(artist, duo, lang, demo) {
  const zh = lang === 'zh'
  const prefix = demo ? (zh ? '【演示】' : '[Demo] ') : ''
  let text
  if (duo) {
    const pair = duo.artists.map((a) => a.name).join(' × ')
    text = zh
      ? pair + '，我们的乐队叫「' + duo.name + '」。下一场，谁来合奏？'
      : pair + ' formed ' + duo.name + '. Who’s playing the next show?'
  } else {
    text = zh
      ? '我的 AI 人格是「' +
        artist.name +
        '」。' +
        artist.line +
        ' 你的角色叫什么？回我角色名，我来做双人海报。'
      : 'I got ' +
        artist.name +
        '. ' +
        artist.line +
        ' Reply with your role and I’ll make our tour poster.'
  }
  return prefix + text + '\n#PromptDuet https://kkllhhgg.github.io/PromptDuet/#persona'
}
if (typeof module !== 'undefined') module.exports = invitation
