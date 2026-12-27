// A seven-stop tour counts completed days, never consecutive days.
function tourBook(state,done,tr) {
  const full=state.shows>0 && state.shows%7===0 && done===7
  const count=full ? 7 : state.shows%7
  const tour=1+Math.floor((state.shows-count)/7)
  const book=el('petTour')
  const places=tr(['Sprout café','Sugar pier','Moon bay','Vinyl park','Sky gardens','Neon bridge','Cloud arena'],
    ['嫩芽咖啡馆','砂糖码头','月亮湾','黑胶公园','天空花园','霓虹大桥','云端音乐节'])
  book.querySelector('strong').textContent=tr('Tour ','巡演 ')+String(tour).padStart(2,'0')+'  ·  '+count+'/7  ·  '+
    (full?tr('Encore!','巡演圆满！'):done===7?places[count-1]:tr('Next: ','下一站 ')+places[count])
  book.querySelector('small').textContent=done===7?
    tr('Stamped! Come back another day. No streak required.','今日已盖章，下次再来继续巡演，不用连续签到。'):
    tr('Pet, feed and play ball for a tour stamp.','摸头、投喂、玩球各一次，收集一枚巡演印章。')
  const g=book.querySelector('canvas').getContext('2d')
  const {ink,oval,line,box,sparkle}=petBrush(g)
  g.clearRect(0,0,840,114)
  box(60,55,720,4,2,'#605574')
  const palette=['#aeeda5','#ff9ebb','#ffdf8a','#a599ff','#91e2dc','#ffa476','#ffd66c']
  for(let i=0;i<7;i++) {
    const on=i<count, c=on ? palette[(i+tour-1)%7]:'#403553'
    const fg=on ? ink : '#b6a9cf'
    g.save()
    g.translate(60+i*120,57)
    g.rotate(on?(i%2 ? .12:-.12):0)
    oval(0,0,49,49,c,i===count?'#fff3c4':'#514362',3)
    g.setLineDash([5,5])
    oval(0,0,41,41,null,fg,2)
    g.setLineDash([])
    switch(i) {
      case 0:
        line('M0 21V-4Q-24 0 -24 -20Q0 -20 0 -4Q3 -19 24 -19Q24 1 0 -4',null,fg,6)
        break
      case 1:
        oval(0,0,23,23,fg);oval(0,0,9,9,c)
        for(let k=0;k<7;k++){oval(0,-16,4,2,c);g.rotate(2*Math.PI/7)}
        break
      case 2:
        oval(0,0,23,23,fg);oval(10,-7,19,19,c);sparkle(12,-11,10,fg)
        break
      case 3:
        oval(0,0,25,25,fg);oval(0,0,11,11,c);oval(0,0,4,4,fg)
        break
      case 4:
        for(let k=0;k<5;k++){oval(0,-14,10,12,fg);g.rotate(2*Math.PI/5)}
        oval(0,0,9,9,c)
        break
      case 5:
        line('M3 -24L-20 4H-4L-8 25L20 -6H5L11 -24Z',fg,null)
        break
      case 6:
        line('M-20 17L-25 -14L-9 -4L0 -23L10 -4L25 -14L20 17Z',fg,null)
        sparkle(0,4,9,c)
    }
    g.restore()
  }
}
