// Fixed labels keep arbitrary phrases, names and pasted content off the map.
const Topics = (() => {
  const catalog = [
    [
      'AI',
      '人工智能',
      /\b(ai|llms?|gpt|chatgpt|claude|codex|prompts?|transformers?)\b|人工智能|大模型|提示词|神经网络/,
    ],
    [
      'Code',
      '编程',
      /\b(code|coding|python|rust|typescript|java|javascript|programming|debug)\b|代码|编程|调试|程序/,
    ],
    ['Data', '数据', /\b(data|sql|pandas|database|csv|dataset|statistics)\b|数据|统计|表格/],
    ['Web', '网页', /\b(html|css|react|vue|website|web|frontend)\b|网站|前端|网页/],
    [
      'Systems',
      '系统',
      /\b(linux|docker|server|kubernetes|cloud|windows)\b|操作系统|服务器|容器|云计算/,
    ],
    ['Design', '设计', /\b(design|logo|figma|ux|ui|typography)\b|设计|排版|界面|配色/],
    ['Music', '音乐', /\b(music|songs?|piano|audio|chords?|guitar|melody)\b|音乐|旋律|歌曲|钢琴|吉他/],
    [
      'Visual art',
      '视觉艺术',
      /\b(art|illustration|painting|photos?|images?|drawing)\b|插画|绘画|图像|摄影|照片|图片/,
    ],
    ['Film', '影视', /\b(films?|movies?|video|animation|cinema)\b|电影|动画|视频|剪辑/],
    ['Games', '游戏', /\b(games?|gaming|unity|godot|gameplay)\b|游戏|关卡/],
    [
      'Writing',
      '写作',
      /\b(writing|essay|novel|story|poetry|rewrite|write|draft)\b|写作|小说|故事|文案|改写|润色/,
    ],
    [
      'Languages',
      '语言',
      /\b(translate|translation|english|grammar|vocabulary|spanish|japanese)\b|翻译|英语|英文|日语|语法|单词/,
    ],
    [
      'Math',
      '数学',
      /\b(math|algebra|calculus|geometry|equations?|matrix)\b|数学|代数|方程|几何|微积分/,
    ],
    [
      'Science',
      '科学',
      /\b(science|physics|chemistry|astronomy|biology|space)\b|物理|化学|科学|天文|宇宙/,
    ],
    [
      'Learning',
      '学习',
      /\b(learn|study|exam|lesson|tutorial|education|homework)\b|学习|课程|教程|考试|作业|复习/,
    ],
    ['Research', '研究', /\b(research|papers?|thesis|citation|literature)\b|论文|研究|文献|调研/],
    ['Travel', '旅行', /\b(travel|flight|hotel|itinerary|tourism)\b|旅行|旅游|酒店|行程/],
    ['Food', '美食', /\b(recipe|cooking|food|baking|coffee)\b|食谱|烹饪|美食|咖啡|做饭/],
    ['Work', '职场', /\b(career|resume|interview|meeting|email)\b|面试|简历|职场|会议|邮件/],
    ['Product', '产品', /\b(product|startup|marketing|business|roadmap)\b|产品|创业|营销|商业|路线图/],
    ['History', '历史', /\b(history|historical|ancient|dynasty)\b|历史|古代|朝代/],
    ['Sports', '运动', /\b(sports?|running|football|basketball|workout)\b|运动|健身|跑步|足球|篮球/],
    ['Hardware', '硬件', /\b(hardware|arduino|robot|cpu|gpu|fpga)\b|硬件|芯片|电路|机器人/],
    ['Open source', '开源', /\b(github|git|open source|pull request)\b|开源|仓库|版本控制/],
  ]
  const label = (id, lang) => catalog[id][lang === 'zh' ? 1 : 0]
  const size = catalog.length
  function create() {
    const frames = new Map()
    function record(key, text) {
      if (!frames.has(key)) frames.set(key, { matrix: new Uint32Array(size * size), seen: 0, hits: 0 })
      const frame = frames.get(key)
      frame.seen++
      const clean = text.normalize('NFKC').toLowerCase()
      const found = []
      catalog.forEach(([, , pattern], i) => {
        if (pattern.test(clean)) found.push(i)
      })
      if (found.length) frame.hits++
      for (const i of found) for (const j of found) frame.matrix[i * size + j]++
    }
    function snapshot(until = '9999-12') {
      const totals = new Float64Array(size * size)
      let seen = 0,
        hits = 0
      for (const [date, frame] of frames) {
        if (date > until) continue
        seen += frame.seen
        hits += frame.hits
        frame.matrix.forEach((v, i) => (totals[i] += v))
      }
      const nodes = [],
        edges = []
      for (let i = 0; i < size; i++) {
        const count = totals[i * size + i]
        if (!count) continue
        nodes.push({ id: i, count })
        for (let j = i + 1; j < size; j++) {
          const weight = totals[i * size + j]
          if (weight) edges.push({ a: i, b: j, weight })
        }
      }
      nodes.sort((a, b) => b.count - a.count || a.id - b.id)
      edges.sort((a, b) => b.weight - a.weight)
      return { nodes, edges, hits, seen }
    }
    return { record, snapshot, dates: () => [...frames.keys()].sort() }
  }
  function demo() {
    const map = create()
    for (let m = 1; m <= 12; m++) {
      for (let i = 0; i < 20 + m * 2; i++) {
        const n = 4 + Math.floor(m * 1.6)
        const a = (i * 7 + m) % n
        const b = i % 3 === 0 ? 0 : (a + 1) % n
        map.record(
          '2026-' + String(m).padStart(2, '0'),
          label(a, 'zh') + ' ' + label(b, 'zh') + (i % 5 ? '' : ' 设计'),
        )
      }
    }
    return map
  }
  return { create, demo, label, size }
})()
if (typeof module !== 'undefined') module.exports = Topics
