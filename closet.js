function installCloset(tr, get, change, onSwitch) {
  const groups = {
    kind: [['Performer','角色'],['Follow activity','跟随作息']],
    hat: [['Headwear','头饰'],['None','无'],['Sprout','嫩芽'],['Bow','糖果结'],['Beret','贝雷帽'],['Crown','皇冠'],['Halo','星环']],
    coat: [['Outfit','衣服'],['None','无'],['Mint','薄荷外套'],['Coral','珊瑚衫'],['Sailor','水手服'],['Velvet','丝绒礼服']],
    scene: [['Scenery','舞台'],['Moonlight','月光屋顶'],['Peach','蜜桃黄昏'],['Lagoon','海盐汽水'],['Aurora','极光之夜']],
    eyes: [['Expression','眼神'],['Classic','水汪汪'],['Twinkle','星星眼'],['Joy','笑眯眯']],
    pace: [['Movement','步伐'],['Wander','散步'],['Dash','小跑'],['Slow','慢悠悠'],['Stay','原地等候']],
  }
  const tabs = Array.from(el('petTabs').children)
  const select = tab => {
    for(const btn of tabs) {
      const chosen = btn === tab
      btn.setAttribute('aria-pressed',chosen)
      el(btn.dataset.panel).hidden = !chosen
    }
    onSwitch()
  }
  for(const btn of tabs) btn.onclick = () => select(btn)
  for (const key of Object.keys(groups)) {
    const label = document.createElement('label')
    const input = document.createElement('select')
    input.id = 'pet-' + key
    input.onchange = () => change({[key]:input.value})
    label.append(document.createElement('span'),input)
    el('petSelectors').append(label)
  }
  const name = el('petName'), line = el('petLine'), color = el('petColor')
  name.oninput = () => change({name:name.value})
  line.oninput = () => change({line:line.value})
  color.oninput = () => change({color:color.value})
  el('resetColor').onclick = () => change({color:''})
  el('petShuffle').onclick = () => {
    const patch = {}
    for (const key of ['hat','coat','scene','eyes']) {
      const unlocked = Array.from(el('pet-'+key).options).filter(o=>!o.disabled)
      patch[key] = unlocked[Math.floor(Math.random()*unlocked.length)].value
    }
    if (Object.keys(patch).every(key => patch[key] === get()[key]))
      patch.hat = patch.hat === 'none' ? 'sprout' : 'none'
    change(patch)
  }
  function refresh(reset=false, baseColor) {
    const s=get(), level=PetLife.level(s), custom=s.kind==='custom'
    tabs[0].textContent=tr('Care','陪伴')
    tabs[1].textContent=tr('Wardrobe','衣橱')
    if(reset) select(tabs[0])
    for (const [key,labels] of Object.entries(groups)) {
      const input=el('pet-'+key)
      input.previousElementSibling.textContent=tr(...labels[0])
      input.replaceChildren()
      PetLife.options[key].forEach((value,i)=>{
        if(value==='custom' && !s.image) return
        const need=PetLife.gates[value] || 1
        const label=key==='kind' && i ?
          (value==='custom'?tr('Custom','自定义'):Lineup.member(value,lang).name) : tr(...labels[i+1])
        const option=new Option(label+(need>level?' · Lv.'+need:''),value)
        option.disabled=need>level
        input.add(option)
      })
      input.value=s[key]
      input.disabled=custom && key==='eyes'
    }
    const field = (input,label,value) => {
      input.previousElementSibling.textContent=label
      if(input.value!==value) input.value=value
    }
    field(name,tr('Nickname','昵称'),s.name)
    field(line,tr('Catchphrase','口头禅'),s.line)
    name.placeholder=tr('Auto','自动')
    line.placeholder=tr('Say hello…','自我介绍…')
    field(color,tr('Fur color','毛色')+(level<3?' · Lv.3':''),s.color || baseColor)
    color.disabled=custom || level<3
    el('resetColor').disabled=!s.color
    el('resetColor').textContent=tr('Reset','原色')
    el('petShuffle').textContent=tr('✦ Surprise outfit','✦ 今日穿搭盲盒')
    el('petCard').textContent=tr('Save portrait ↓','收藏伙伴卡 ↓')
    el('petHelp').textContent=custom ? tr('Custom artwork keeps its own eyes and colors.','自定义画作保留原有眼睛和颜色。') :
      tr('Outfits are just for your buddy. Your AI persona stays the same.', '装扮只改变伙伴，不会修改你的 AI 人格。')
  }
  return refresh
}

// Opt-in portrait. No activity counts, dates or imported chat content.
function portrait(artist, state, image, title) {
  const card = document.createElement('canvas')
  card.width=1080
  card.height=1350
  const g=card.getContext('2d')
  const y=card.width*240/380
  const stage=document.createElement('canvas')
  stage.width=1080
  stage.height=Math.round(y)
  paintNest(stage,artist,Bond.level(state),1,0,state,{walk:Stroll.start(),image})
  const {ink,box,sparkle}=petBrush(g)
  box(0,0,1080,1350,0,artist.light)
  g.fillStyle=ink
  g.font='bold 54px system-ui'
  g.fillText('PromptDuet',64,113)
  g.textAlign='right'
  g.font='bold 30px monospace'
  g.fillText('PET CLUB   /   LV.'+PetLife.level(state),1016,106)
  g.save()
  g.beginPath()
  g.roundRect(56,180,968,Math.round(y*968/1080),50)
  g.clip()
  g.drawImage(stage,56,180,968,Math.round(y*968/1080))
  g.restore()
  g.textAlign='center'
  g.font='900 100px system-ui'
  g.fillText(title,540,973,950)
  g.font='bold 36px system-ui'
  g.fillText(state.line || artist.line,540,1069,930)
  box(62,1160,956,3,1,ink)
  g.font='bold 29px monospace'
  g.fillText('github.com/kkllhhgg/PromptDuet',540,1260)
  for (const x of [100,980]) sparkle(x,1248,33,ink)
  return card
}
