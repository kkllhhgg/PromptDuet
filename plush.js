// Original cut-paper shapes. The same rig drives the room, mini view and desktop frames.
function petBrush(g) {
  const ink = '#352347', cream = '#fff4db'
  g.lineCap = g.lineJoin = 'round'
  function paint(path, fill, stroke, width) {
    if (fill) { g.fillStyle = fill; g.fill(path) }
    if (stroke) { g.strokeStyle = stroke; g.lineWidth = width; g.stroke(path) }
  }
  function oval(x,y,w,h,fill,stroke=null,width=2) {
    const p = new Path2D()
    p.ellipse(x,y,w,h,0,0,Math.PI*2)
    paint(p,fill,stroke,width)
  }
  function box(x,y,w,h,r,fill,stroke=null,width=2) {
    const p = new Path2D()
    p.roundRect(x,y,w,h,r)
    paint(p,fill,stroke,width)
  }
  function line(d,fill,stroke=ink,width=2) {
    paint(new Path2D(d),fill,stroke,width)
  }
  function gradient(y, end, ...colors) {
    const brush = g.createLinearGradient(0,y,0,end)
    colors.forEach((c,i) => brush.addColorStop(i/(colors.length-1),c))
    return brush
  }
  function mirror(fn) {
    for (const sign of [-1,1]) {
      g.save()
      g.scale(sign,1)
      fn(sign)
      g.restore()
    }
  }
  function sparkle(x,y,r,c) {
    g.save()
    g.translate(x,y)
    g.scale(r/10,r/10)
    line('M0 -10Q1 -1 9 0Q1 1 0 10Q-1 1 -9 0Q-1 -1 0 -10',c,null)
    g.restore()
  }
  return {ink,cream,oval,box,line,gradient,mirror,sparkle}
}

function paintPlush(g, artist, pet, pose) {
  g.save()
  const {ink,cream,oval,box,line,gradient,mirror,sparkle} = petBrush(g)
  const {id} = artist, fur = pet.color || artist.light
  const {time, step, facing, happy, image} = pose
  const shade = pet.color ? '#31254350' : artist.dark
  const feet = Math.sin(step), bob = Math.abs(feet)*3 + Math.sin(time*3)*1.4
  const coat = {mint:'#55dcc8',sunset:'#ff7b72',sailor:'#638cff',velvet:'#ae74ee'}[pet.coat]
  if (image) {
    g.translate(0,-bob)
    g.rotate(feet*.055)
    g.drawImage(image,-67,-136,134,134)
  } else {
    // Swinging tail and counter-stepping shoes.
    g.save()
    g.scale(facing,1)
    g.translate(-21,-25)
    g.rotate(.15*Math.sin(time*4)+.09*feet)
    if (id === 'fox' || id === 'cat') {
      line('M0 4Q-49 18 -48 -27Q-46 -40 -36 -29Q-25 -14 0 -14Z',fur,ink,3)
      line('M-47 -24Q-46 -39 -34 -25L-29 -20L-38 -13L-43 -15L-45 -10Z',cream,null)
    }
    if (id === 'rabbit' || id === 'bear') oval(-14,2,13,12,cream,ink,3)
    g.restore()
    mirror(s => {
      const swing = feet*s
      oval(16+4*swing,-7-6*Math.max(0,swing),12,7,cream,ink,3)
    })
    g.translate(0,-bob)
    oval(0,-33,32,24,fur,ink,3)
    oval(0,-30,20,18,cream)
    if (id === 'jelly') mirror(s => oval(12,-18+feet*s*3,7,10,fur,ink))
  }
  if (coat) {
    line('M-30 -47Q-35 -35 -34 -17Q0 -6 34 -17Q35 -35 30 -47Z',coat,ink,3)
    line('M-32 -43L0 -27L32 -43',null,cream,5)
    oval(0,-26,5,5,'#ffdf74',ink,1.5)
    sparkle(-1,-27,3,'white')
    if (pet.coat === 'velvet') mirror(()=>line('M0 -29Q22 -45 15 -20Z','#ffe689'))
  }
  if (!image) {
    mirror(s => {
      g.save()
      g.translate(29,-37)
      g.rotate(.36+feet*s*.48+(happy?1.35:0))
      oval(0,6,8,13,fur,ink,2.6)
      oval(0,12,6,5,cream)
      g.restore()
    })
    g.translate(facing*2,-87)
    g.rotate(.035*Math.sin(time*2)+.025*feet)
    const fill = gradient(-51,53,'#fff9ee',fur,fur)
    line('M-56 1C-62 -67 62 -67 56 1',null,ink,10)
    line('M-56 1C-62 -67 62 -67 56 1',null,'#9488cc',4)
    mirror(() => {
      if (id === 'rabbit') {
        g.save()
        g.translate(23,-37)
        g.rotate(.26+.08*Math.sin(time*3))
        oval(0,-17,13,29,fur,ink,3)
        oval(0,-21,6,18,'#ff99af')
        g.restore()
      } else if (id === 'bear') {
        oval(38,-33,19,19,fur,ink,3)
        oval(38,-33,11,11,'#ffaab7')
      } else if (['fox','cat','owl'].includes(id)) {
        line('M14 -32Q44 -73 49 -49Q54 -29 48 -8Z',fur,ink,3)
        line('M26 -31L43 -47L44 -22Z',id==='fox'?ink:'#ff9aaa',null)
      }
    })
    if (id==='finch') line('M-6 -37Q-18 -70 4 -48Q27 -67 13 -35Z',fur,ink,3)
    if (id==='egg') line('M0 -51C57 -51 87 43 0 43C-87 43 -57 -51 0 -51Z',fill,ink,3)
    else line('M0 -42Q48 -43 54 -4C68 32 39 45 0 45C-39 45 -68 32 -54 -4Q-48 -43 0 -42Z',fill,ink,3)
    if (id==='jelly') for(let x=-36;x<=36;x+=18) oval(x,35,10,7,fur)
    oval(0,11,52,30,shade)
    oval(0,7,54,32,fur)
    if (id==='cat' || id==='fox')
      line('M-52 15Q-29 6 0 20Q29 6 52 15Q42 41 0 41Q-42 41 -52 15Z',cream,null)
    if (id==='egg') line('M-22 -38L-11 -34L-16 -28L-5 -22',null,ink)
    else if(id==='cat') mirror(()=>line('M7 -37L7 -29',null,artist.dark,5))
    else sparkle(0,-27,8,cream)
    mirror(s => {
      if (id==='owl') oval(22,3,21,23,cream)
      if (id==='bear' || id==='rabbit') oval(7,19,11,9,cream)
      box(49,-14,15,35,7,'#473761',ink,3)
      box(56,-10,11,26,5,'#8c80c6',ink)
      box(59,-6,4,15,2,'#ffe097')
      oval(35,17,9,4,'#ff8099')
      line('M32 16L31 18M37 16L36 18',null,'#ffe0db',1)
      if (happy || pet.eyes==='smile' || (time>0 && time%4.1<.13))
        line('M13 6Q21 -7 30 6',null,ink,4)
      else {
        oval(21,4,9,12,ink)
        oval(21,8,6,5,'#74456b')
        if (pet.eyes==='spark') sparkle(21,2,9,'#fff299')
        else oval(21-3*s,0,3.7,4,'white')
        oval(21+3*s,9,1.8,1.8,'#ffe9ef')
      }
      if (id==='cat') line('M41 9L48 7M41 12L48 13',null,ink,1.4)
    })
    if (happy) line('M-7 15Q0 18 7 15Q1 34 -7 15Z','#ff879b')
    else if (id==='finch'||id==='owl') line('M-7 13Q0 8 7 13L0 20Z','#ffbd40')
    else {
      oval(0,12,3,2,ink)
      line('M-8 16Q-4 21 0 16Q4 21 8 16',null,ink,2)
    }
  } else g.translate(0,-87)
  g.translate(0,-41)
  if (pet.hat==='sprout') {
    line('M0 4Q4 -8 -5 -16',null,ink,3)
    line('M0 -7Q-20 -6 -17 -19Q-2 -22 0 -7Z','#ccff74')
    line('M1 -5Q6 -24 19 -15Q18 -5 1 -5Z','#7bdba1')
  } else if (pet.hat==='bow') {
    g.translate(28,6)
    g.rotate(.29)
    mirror(()=>line('M0 0Q22 -22 18 3Q21 21 0 0Z','#ff6894'))
    oval(0,1,6,6,'#ffd397',ink)
  } else if (pet.hat==='beret') {
    g.rotate(-.18)
    oval(0,-6,28,12,'#fe775a',ink,3)
    box(-20,-4,40,7,3,'#dc5466',ink)
    line('M-4 -18L0 -23',null,ink,5)
    sparkle(14,-9,6,cream)
  } else if (pet.hat==='crown') {
    line('M-19 0L-24 -22L-9 -12L0 -28L10 -12L24 -22L19 0Z','#ffce52',ink,3)
    sparkle(0,-9,7,cream)
  } else if (pet.hat==='halo') {
    oval(0,-24,28,7,null,'#ffe675',5)
    sparkle(25,-27,9,cream)
  }
  g.restore()
}
