// Only the public character and its catchphrase travel to the poster.
const Lineup = (() => {
  const cast = {
    owl: [
      ['Moon Owl', '月光鸮'],
      ['The moon is my desk lamp.', '月亮是我的台灯。'],
      '#bba2ff',
      '#7c63d5',
    ],
    finch: [
      ['Dawn Finch', '破晓雀'],
      ['I sing before the kettle boils.', '水还没开，我先开嗓。'],
      '#ffda71',
      '#f39046',
    ],
    bear: [
      ['Bass Bear', '低音熊'],
      ['I turn the afternoon into a bass line.', '午后的低音，归我管。'],
      '#80e7cf',
      '#249f98',
    ],
    fox: [
      ['Neon Fox', '霓虹狐'],
      ['The sun clocks out. I soundcheck.', '太阳下班，我来试音。'],
      '#ffae80',
      '#fa634e',
    ],
    rabbit: [
      ['Laser Bunny', '聚光兔'],
      ['One spotlight. The whole show.', '一束追光，包下全场。'],
      '#ffa6d5',
      '#de579b',
    ],
    cat: [
      ['Stereo Cat', '双声猫'],
      ['One ear on each channel.', '一只耳朵，承包一个声道。'],
      '#9ad4ff',
      '#5185ea',
    ],
    jelly: [
      ['Prism Jelly', '棱镜水母'],
      ['Every hour gets a different color.', '把每个时段调成不同的颜色。'],
      '#d2f680',
      '#54c1ad',
    ],
    egg: [
      ['Sound Egg', '初音蛋'],
      ['My debut is still incubating.', '首张专辑，正在孵化。'],
      '#ffdfa0',
      '#eba64a',
    ],
  }
  function member(id, lang) {
    const [names, lines, light, dark] = cast[id]
    const i = lang === 'zh' ? 1 : 0
    return { id, name: names[i], line: lines[i], light, dark }
  }
  function reason(result, lang) {
    const { id, blocks, total, first, second, peak } = result
    const zh = lang === 'zh'
    const pct = (n) => Math.round((1000 * n) / total) / 10 + '%'
    const slot = (i) => ['00:00–06:00', '06:00–12:00', '12:00–18:00', '18:00–24:00'][i]
    if (id === 'egg')
      return zh
        ? '这个区间只有 ' + total + ' 条提问。至少有 12 条记录才会根据节奏分配角色。'
        : 'Only ' +
            total +
            (total === 1 ? ' prompt' : ' prompts') +
            ' in this period. Rhythm roles start at 12.'
    if (id === 'rabbit')
      return zh
        ? '同一个两小时时段占了 ' + pct(peak) + '，达到 60% 的聚光线。'
        : 'One two-hour slot holds ' + pct(peak) + ' of your prompts, at least 60%.'
    if (id === 'jelly')
      return zh
        ? '把一天分为四个六小时时段，最忙的一段也只占 ' + pct(blocks[first]) + '，没有超过三分之一。'
        : 'Of four six-hour blocks, even your busiest takes just ' +
            pct(blocks[first]) +
            ', at most one third.'
    if (id === 'cat')
      return zh
        ? slot(first) +
            ' 和 ' +
            slot(second) +
            ' 的提问占比分别为 ' +
            pct(blocks[first]) +
            '、' +
            pct(blocks[second]) +
            '，相差不超过 5 个百分点。'
        : slot(first) +
            ' and ' +
            slot(second) +
            ' lead at ' +
            pct(blocks[first]) +
            ' and ' +
            pct(blocks[second]) +
            ', within five percentage points.'
    return zh
      ? '你有 ' + pct(blocks[first]) + ' 的提问落在 ' + slot(first) + '，是四个时段中占比最高的一段。'
      : slot(first) + ' leads the four six-hour blocks with ' + pct(blocks[first]) + ' of your prompts.'
  }
  return { member, reason }
})()
if (typeof module !== 'undefined') module.exports = Lineup
