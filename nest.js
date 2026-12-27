function paintNest(canvas, artist, rank, time, jump, pet, pose) {
  const g = canvas.getContext('2d')
  g.save()
  g.scale(canvas.width / 380, canvas.height / 240)
  const {ink,cream,oval,box,line,gradient,sparkle} = petBrush(g)
  const colors = {
    roof: ['#292057','#956ddb','#ffc6ab'],
    peach: ['#ae5e90','#ff957e','#ffebbb'],
    lagoon: ['#155089','#45bcc7','#fcf3bf'],
    aurora: ['#121743','#455bba','#7ff3d7'],
  }[pet.scene]
  box(0,0,380,240,0,gradient(0,182,...colors))
  if (pet.scene==='aurora') {
    for(let x=0;x<380;x+=3) {
      const y=36+17*Math.sin(.04*x+time)
      box(x,y-40,3,78,0,gradient(y-40,y+38,'#7fefed00','#70fad952','#b389f300'))
    }
  }
  const halo = g.createRadialGradient(298,59,14,298,59,63)
  halo.addColorStop(0,'#fff5baaa')
  halo.addColorStop(1,'#fff5ba00')
  oval(298,59,64,64,halo)
  oval(298,59,23,23,'#fff3c8')
  for(let i=0;i<48;i++) {
    g.globalAlpha=.6+.36*Math.cos(i+time*2)
    sparkle((i*137)%379,(i*i*37)%120,i%5?1.7:4,cream)
  }
  g.globalAlpha=1
  for(const [x,y] of [[32,92],[98,76],[321,84],[250,106]]) {
    const drift=x+6*Math.sin(time*.24+x)
    for(let i=-2;i<=2;i++) oval(drift+i*13,y,13,16-5*Math.abs(i),'#ffd6d970')
  }
  for(let i=0;i<26;i++) {
    const x=15*i,y=110+((37*i)%39)
    box(x,y,16,60,3,'#71529670')
  }
  for(let i=0;i<16;i++) {
    const x=i*26-10,y=125+(i*41)%35
    box(x+3,y-6,12,6,0,'#534478')
    box(x,y,25,64,2,gradient(y,187,'#51467b','#372f5a'))
    for(let j=0;j<9;j++)
      box(x+3+j%3*7,y+5+Math.floor(j/3)*9,4,5,1,(i+j)%3?'#ba8caf':'#ffe4a6')
  }
  // Festival bulbs on two hanging cables.
  for(const side of [0,1]) {
    g.save()
    if(side){ g.translate(380,0);g.scale(-1,1) }
    line('M-8 5Q60 64 149 -8',null,ink,1.4)
    for(let i=0;i<6;i++) {
      const k=.09+i*.15, x=-8+136*k+21*k*k, y=5+118*k-131*k*k
      box(x-1.7,y,3.4,6,1,ink)
      oval(x,y+8,4,5,['#ffe780','#ffa8b8','#a2ffe3'][i%3])
      oval(x,y+8,8,9,'#fff6b828')
    }
    g.restore()
  }
  box(0,173,380,68,0,gradient(173,240,'#724b79','#33204d'))
  box(0,173,380,4,0,'#ffc6a6')
  for(let i=0;i<11;i++) {
    g.strokeStyle='#39204b60'
    g.beginPath()
    g.moveTo(i*38,177);g.lineTo(i*56-90,240);g.stroke()
  }
  for(const y of [193,215])box(0,y,380,1,0,'#39204b60')
  oval(190,210,135,22,'#311f4e')
  oval(190,207,135,21,artist.light)
  oval(190,207,128,18,'#5d407d')
  oval(190,206,106,14,null,'#b889c5',1)
  for (const x of [23,357]) {
    if (rank>=3) {
      box(x-17,151,34,47,6,'#281c46',ink)
      oval(x,180,13,13,'#705495')
      oval(x,180,6,6,artist.light)
      box(x-9,157,18,3,1,cream)
    } else {
      for(let i=-1;i<2;i++) oval(x+i*6,169+Math.abs(i)*4,5,13,'#70d5b6',ink)
      box(x-12,177,24,16,4,'#f8997a',ink)
      box(x-14,176,28,5,2,'#ffdab1',ink)
    }
  }
  for (let i=0;i<rank;i++) sparkle(22+i*13,58+2*Math.sin(i+time*2),6,'#ffec85')
  const {x, walking, step} = pose.walk
  oval(x,207,45-8*jump,7,'#26133a88')
  g.save()
  g.translate(x,204-jump*15)
  paintPlush(g,artist,pet,{time,step:walking?step:0,facing:pose.walk.facing,
    happy:jump>.05,image:pose.image})
  g.restore()
  if (jump>0) {
    g.translate(x,0)
    line('M-66 83C-87 72 -68 60 -66 70C-59 60 -47 72 -66 83','#ff88a8',cream,1.4)
    sparkle(64,97-22*jump,10,'#ffec92')
    sparkle(-50,50-16*jump,7,cream)
    if (pose.action === 'feed' || pose.action === 'ball') {
      const ball = pose.action === 'ball'
      const t = pose.phase
      const side = x > 190 ? -1 : 1
      g.translate(side * (ball ? 72 + 26*Math.sin(t*Math.PI) : 94*(1-t)),
        ball ? 184 - 78*Math.abs(Math.sin(t*Math.PI*2)) : 185-66*t-58*Math.sin(t*Math.PI))
      const size = ball ? .78 : Math.min(1, (1-t)*3)
      g.scale(size,size)
      g.rotate(ball ? side*t*7 : .3-t*.6)
      paintSnack(g,ball ? 3 : pet.snack)
    }
  }
  g.restore()
}
