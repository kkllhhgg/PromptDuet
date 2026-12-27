// Same illustrated menu on the counter and in the feeding animation.
function paintSnack(g, i) {
  const {ink,cream,oval,line,box,gradient,sparkle} = petBrush(g)
  g.save()
  oval(0,16,22,4,'#110d2444')
  if (i===0) {
    oval(0,2,21,15,'#e99149',ink)
    oval(0,-2,21,14,'#ff92ae',ink)
    oval(0,-3,7,5,'#a75051',ink)
    for(let j=0;j<10;j++){
      const a=j*Math.PI/5
      oval(14*Math.cos(a),-2+9*Math.sin(a),2,1.4,[cream,'#84ffe5','#ffdc70'][j%3])
    }
  } else if (i===1) {
    line('M-22 9Q-21 -1 -6 -15Q0 -21 7 -14Q23 3 21 11Q18 17 0 17Q-22 17 -22 9Z',
      gradient(-12,16,'white','#ffdda5'))
    box(-7,3,14,14,2,'#305561',ink)
    oval(0,-6,4,4,'#ff7a72')
    for(const x of [-11,11]) oval(x,1,1.6,2,ink)
  } else if(i===2) {
    line('M-18 13Q-23 -5 -17 -10H15Q25 -5 18 12Q1 21 -18 13Z',
      gradient(-10,16,'#b5ffe6','#3cb6ae'))
    oval(0,-10,17,5,'#fdf6bf',ink)
    oval(1,-14,7,6,'#ff8194',ink)
    sparkle(-11,0,6,'white')
  } else {
    oval(0,0,18,18,'#ff8958',ink)
    line('M-13 -11Q0 -5 14 -10M-16 8Q1 -7 17 6',null,cream,4)
    oval(-6,-10,4,2,'#fff6d8')
  }
  g.restore()
}
function setupSnacks(serve) {
  for(let i=0;i<3;i++) {
    const btn=document.createElement('button')
    const c=document.createElement('canvas')
    c.width=174
    c.height=144
    const g=c.getContext('2d')
    g.scale(3,3)
    g.translate(29,25)
    paintSnack(g,i)
    btn.append(c,document.createElement('span'))
    btn.onclick=()=>serve(i)
    el('petSnacks').append(btn)
  }
}
