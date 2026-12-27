// Illustrated examples only. No imported activity or persona inference here.
const sleeves = [
  {
    id: 'persona', color: '#c9b1ff',
    name: ['AI persona', 'AI 人格'],
    hint: ['Meet the Moon Owl', '谁是深夜的月光鸮？'],
    description: [
      'Moon Owl takes the night shift. Compare two months to see which of eight musicians matches your prompt times, then make a backstage pass with an achievement badge.',
      '月光鸮喜欢在夜深时登台。完整版会按提问时段匹配八位乐手之一。试着换一个月份，看看主唱有没有变，再给通行证别上一枚成就徽章。',
    ],
    art: '<path d="M18 18 36 29Q50 23 64 29L82 18V56A32 32 0 0 1 18 56Z"/><g fill="#fff4d5"><circle cx="36" cy="49" r="15"/><circle cx="64" cy="49" r="15"/></g><circle cx="38" cy="49" r="7"/><circle cx="62" cy="49" r="7"/><path fill="#ff987d" d="M44 61H56L50 69Z"/>',
  },
  {
    id: 'galaxy', color: '#8ee4df',
    name: ['Topic galaxy', '知识宇宙'],
    hint: ['Follow an idea across months', '回放灵感的星轨'],
    description: [
      'Watch a year of questions form a rotating sky. Pick a star to see which topics often appear together. The studio checks keywords locally across 24 topics.',
      '从第一颗星开始，逐月回放你的提问。旋转星图，点开一颗星，看看哪些兴趣经常一起出现。完整版在本机用关键词识别 24 个主题。',
    ],
    art: '<circle cx="50" cy="50" r="26"/><g stroke="#241c38" fill="none" stroke-width="2"><ellipse cx="50" cy="50" rx="47" ry="15" transform="rotate(-34 50 50)"/><ellipse cx="50" cy="50" rx="45" ry="16" transform="rotate(48 50 50)"/></g><circle cx="82" cy="27" r="7" fill="#fff9eb"/><path d="m50 32 4 14 14 4-14 4-4 14-4-14-14-4 14-4Z" fill="#c9fb79"/>',
  },
  {
    id: 'year', color: '#ffac8d',
    name: ['Year in review', '年度回顾'],
    hint: ['Your year in motion', '把一年剪成短片'],
    description: [
      'Play a short film built from the months you chatted with AI. Hear your first and last active months together and keep a year poster.',
      '让有记录的月份依次登场，听听第一个月与最后一个月的合奏。播完年度故事，还可以把这一年收藏在一张海报里。',
    ],
    art: '<circle cx="50" cy="50" r="37"/><g fill="none" stroke="#ffac8d" stroke-width="5" stroke-dasharray="3 6"><circle cx="50" cy="50" r="31"/></g><path fill="#fff5df" d="M41 33 68 50 41 67Z"/>',
  },
  {
    id: 'awards', color: '#ffe181',
    name: ['Annual awards', '年度榜单'],
    hint: ['Collect your title', '领取你的年度称号'],
    description: [
      'Which month would top your personal chart? Rank months, time slots and days by prompt count. See the evidence behind your titles and save an award cover.',
      '哪个月是你的创作高峰？按提问量排出月份、时段和单日榜，看看十款趣味称号里你拿到了哪些，点开依据，再保存获奖封面。',
    ],
    art: '<path d="M24 17H76V26H91Q90 59 65 59L54 68V77H71V85H29V77H46V68L35 59Q10 59 9 26H24ZM24 32H16Q18 47 29 51ZM76 32H84Q82 47 71 51Z" fill-rule="evenodd"/><path fill="#ffe181" d="m50 24 4 10 11 1-9 7 3 11-9-6-9 6 3-11-9-7 11-1Z"/>',
  },
  {
    id: 'buddy', color: '#f4a4ca',
    name: ['Desk buddy', '桌面伙伴'],
    hint: ['Echo four notes', '和乐手玩每日回声'],
    description: [
      'Bring a musician into a mini window. Repeat four notes for a daily star. Your rooftop stage changes as you spend more days together, with no penalty for a break.',
      '把乐手请到桌面小窗。跟着亮起的顺序敲出四个音符，赢得今天的星星。相伴天数越多，屋顶舞台越丰富，偶尔休息也不会掉级。',
    ],
    art: '<path d="M20 29V13L39 26H61L80 13V64Q80 82 50 82T20 64Z"/><path stroke="#241c38" stroke-width="10" fill="none" d="M11 66V53A39 39 0 0 1 89 53V66"/><path stroke="#fff0df" stroke-width="6" stroke-linecap="round" d="M37 46V53M63 46V53"/><path d="M43 61Q50 72 57 61" fill="none" stroke="#fff0df" stroke-width="3"/>',
  },
  {
    id: 'challenge', color: '#d4fb70',
    name: ['Two truths, one lie', '两真一假'],
    hint: ['Could a friend tell?', '朋友能猜中假话吗？'],
    description: [
      'Pick a year with at least 12 prompts. Turn real activity into three clues with one twist. Send the question card to a friend, then share the answer card after their guess.',
      '选择至少有 12 条提问的一年，用自己的作息和活跃月份出三道线索，其中一句悄悄改了。把题面发给朋友，等对方猜完再发答案图。',
    ],
    art: '<rect x="17" y="18" width="52" height="65" rx="7" transform="rotate(-14 43 50)"/><g transform="rotate(12 60 50)"><rect x="33" y="17" width="52" height="66" rx="7" stroke="#d4fb70" stroke-width="3"/><path d="M48 40A11 11 0 1 1 64 50Q58 53 58 58" fill="none" stroke="#fff7df" stroke-width="7"/><circle cx="58" cy="68" r="4" fill="#fff7df"/></g>',
  },
]
function sleeveArt(item) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  svg.setAttribute('viewBox', '0 0 100 100')
  svg.setAttribute('aria-hidden', 'true')
  svg.style.backgroundColor = item.color
  svg.innerHTML = item.art
  return svg
}
function preview(item) {
  const i = lang === 'zh' ? 1 : 0
  music.pause()
  el('illustration').replaceChildren(sleeveArt(item))
  el('featureName').textContent = item.name[i]
  el('featureDescription').textContent = item.description[i]
  el('detail').showModal()
  el('detail').scrollTop = 0
}
function showSleeves() {
  const i = lang === 'zh' ? 1 : 0
  el('sleeves').replaceChildren(...sleeves.map(item => {
    const button = document.createElement('button')
    button.dataset.feature = item.id
    button.setAttribute('aria-haspopup', 'dialog')
    const title = document.createElement('span')
    const hint = document.createElement('small')
    title.textContent = item.name[i]
    hint.textContent = item.hint[i]
    title.append(hint)
    button.append(sleeveArt(item), title)
    button.onclick = () => preview(item)
    return button
  }))
}
