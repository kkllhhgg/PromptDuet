// The native player reads only fixed-size RGBA frames, never executable or HTML content.
function walkingSkin(artist, pet, image) {
  const canvas = document.createElement('canvas')
  canvas.width=176
  canvas.height=184
  const g=canvas.getContext('2d',{willReadFrequently:true})
  const parts=[new TextEncoder().encode('PDWALK01'), Uint8Array.of(PetLife.options.pace.indexOf(pet.pace))]
  for(let i=0; i<12; i++) {
    g.clearRect(0,0,176,184)
    g.save()
    g.translate(88,178-(i===11?10:0))
    paintPlush(g,artist,pet,{time:i===9?4.12:1,step:i<8?i*Math.PI/4:0,
      facing:1,happy:i>=10,image})
    if(i>=10) {
      const {line,cream}=petBrush(g)
      line('M60 -128C32 -144 55 -158 60 -145C68 -159 87 -144 60 -128','#ff7293',cream,2)
    }
    g.restore()
    parts.push(g.getImageData(0,0,176,184).data)
  }
  return new Blob(parts,{type:'application/octet-stream'})
}
