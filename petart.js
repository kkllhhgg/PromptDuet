// Serialize a single fixed-size RGBA frame only. No original file or metadata in saves.
function petPixels(canvas) {
  const n = PetLife.side
  const {data} = canvas.getContext('2d').getImageData(0,0,n,n)
  let raw = ''
  for(let i=0; i<data.length; i+=4096) raw += String.fromCharCode(...data.subarray(i,i+4096))
  return btoa(raw)
}
function petBitmap(encoded) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = PetLife.side
  const pixels = Uint8ClampedArray.from(atob(encoded), c => c.charCodeAt(0))
  canvas.getContext('2d').putImageData(new ImageData(pixels,PetLife.side),0,0)
  return canvas
}

function installPetArt(tr,get,apply) {
  const board=el('artBoard'), n=PetLife.side, pen=board.getContext('2d',{willReadFrequently:true})
  const status=el('artStatus'), ink=el('artInk'), file=el('artFile'), eraser=el('artErase')
  let version=0, stroke, history=[], current='', sprite
  function available() { return PetLife.level(get()) >= PetLife.gates.custom }
  function snapshot() {
    version++
    history.push(pen.getImageData(0,0,n,n))
    if(history.length>24) history.shift()
    el('artUndo').disabled=false
    status.textContent=''
  }
  function clear() {
    pen.clearRect(0,0,n,n)
  }
  function edit(e) {
    if (stroke?.id !== e.pointerId) return
    const r=board.getBoundingClientRect()
    const cell = v => Math.max(0,Math.min(15,Math.floor(v*16)))
    const x=cell((e.clientX-r.left)/r.width)
    const y=cell((e.clientY-r.top)/r.height)
    const from=stroke.last || {x,y}
    const steps=Math.max(1,Math.abs(x-from.x),Math.abs(y-from.y))
    for(let i=1;i<=steps;i++) {
      const col=Math.round(from.x+(x-from.x)*i/steps)
      const row=Math.round(from.y+(y-from.y)*i/steps)
      if (eraser.getAttribute('aria-pressed')==='true') pen.clearRect(col*8,row*8,8,8)
      else {
        pen.fillStyle=ink.value
        pen.fillRect(col*8,row*8,8,8)
      }
    }
    stroke.last={x,y}
  }
  board.onpointerdown=e=>{
    if(!available() || e.button!==0 || stroke) return
    snapshot()
    stroke={id:e.pointerId}
    board.setPointerCapture(e.pointerId)
    edit(e)
  }
  board.onpointermove=edit
  board.onlostpointercapture=e=>{ if(stroke?.id===e.pointerId) stroke=null }
  eraser.onclick=()=>eraser.setAttribute('aria-pressed',eraser.getAttribute('aria-pressed')!=='true')
  ink.oninput=()=>eraser.setAttribute('aria-pressed',false)
  el('artUndo').onclick=()=>{
    if(!history.length) return
    version++
    pen.putImageData(history.pop(),0,0)
    el('artUndo').disabled=!history.length
    status.textContent=''
  }
  el('artClear').onclick=()=>{snapshot();clear()}
  el('artPick').onclick=()=>file.click()
  file.onchange=async()=>{
    const item=file.files[0]
    file.value=''
    if(!item || !available()) return
    const request=++version
    let bitmap
    try {
      if(item.size>5*1024*1024 || !['image/png','image/webp','image/jpeg'].includes(item.type)) throw Error('type')
      const header=String.fromCharCode(...new Uint8Array(await item.slice(0,12).arrayBuffer()))
      if(!/^(\x89PNG\r\n\x1a\n|\xff\xd8\xff|RIFF[\s\S]{4}WEBP)/.test(header)) throw Error('format')
      bitmap=await createImageBitmap(item)
      if(request!==version || !el('buddyRoom').open || !available()) return
      const {width:w,height:h}=bitmap
      const k=n/Math.max(w,h)
      snapshot()
      clear()
      pen.imageSmoothingQuality='high'
      pen.drawImage(bitmap,(n-w*k)/2,(n-h*k)/2,w*k,h*k)
      status.textContent=tr('Preview ready. Apply to wear it.','预览已生成，点「变身」应用。')
    } catch {
      if(request===version) status.textContent=tr('Choose a valid PNG, JPEG or WebP up to 5 MiB.','请选择有效的 PNG、JPEG 或 WebP，不超过 5 MiB。')
    } finally { bitmap?.close() }
  }
  el('artApply').onclick=()=>{
    if(!available()) return
    if(!pen.getImageData(0,0,n,n).data.some((v,i)=>i%4===3 && v>0)) {
      status.textContent=tr('Draw or choose a picture first.','请先画一笔或选择图片。')
      return
    }
    version++
    apply({kind:'custom',image:petPixels(board)})
    status.textContent=tr('New look applied!','变身成功！')
  }
  el('artForget').onclick=()=>{
    if(!confirm(tr('Remove custom art and clear the drawing board?', '删除自定义形象并清空画板？'))) return
    apply({image:'',kind:get().kind==='custom'?'auto':get().kind})
    reset()
  }
  function reset() {
    version++
    stroke=null
    clear()
    if(sprite) pen.drawImage(sprite,0,0)
    history=[]
    el('artUndo').disabled=true
    eraser.setAttribute('aria-pressed',false)
    status.textContent=''
  }
  return (init=false)=>{
    const state=get()
    if(current!==state.image) {
      current=state.image
      sprite=current ? petBitmap(current) : null
    }
    if(init) reset()
    const tab=el('petTabs').lastElementChild
    tab.textContent=tr('Studio','画室')+(available()?'':' · Lv.4')
    el('artLock').hidden=available()
    el('artEditor').hidden=!available()
    el('artLock').textContent=tr('At Lv.4, draw a pixel pet or bring a local image to life. Earn XP with pats, snacks, fetch and Daily echo. Save today’s progress before leaving.',
      'Lv.4 就能亲手画一只像素宠物，或让自己的图片动起来。摸头、投喂、玩球和每日回声都会积累经验。离开前记得保存今天的进度。')
    for(const [id,en,cn] of [['Erase','Eraser','橡皮'],['Undo','Undo','撤销'],['Clear','Clear','清空'],
      ['Pick','Import','导入图片'],['Apply','Wear art','变身'],['Forget','Remove','删除形象']])
      el('art'+id).textContent=tr(en,cn)
    el('artForget').hidden=!state.image
    el('artHint').textContent=tr('Draw or import a transparent PNG, JPEG or WebP up to 5 MiB. Only applied pixels are saved. No uploads.',
      '直接绘制或导入 PNG、JPEG、WebP，推荐透明背景，不超过 5 MiB。只保存变身后的像素，不上传。')
    board.setAttribute('aria-label',tr('Pixel canvas','像素画板'))
    ink.setAttribute('aria-label',tr('Ink','画笔颜色'))
    return state.kind==='custom'?sprite:null
  }
}
