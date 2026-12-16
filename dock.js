// A compact live view follows the parent session. No URL or user data is sent.
async function buddyWindow(title, petLabel, backLabel, pet, back, onClose) {
  const size = { width: 340, height: 280 }
  let child
  try {
    child = window.documentPictureInPicture?.requestWindow
      ? await window.documentPictureInPicture.requestWindow(size)
      : window.open('', '_blank', 'popup,width=340,height=280')
  } catch {
    child = window.open('', '_blank', 'popup,width=340,height=280')
  }
  if (!child) throw Error('blocked')
  const doc = child.document
  doc.title = title
  doc.documentElement.lang = document.documentElement.lang
  const style = doc.createElement('style')
  style.textContent =
    'body{margin:0;background:#171326;color:white;font:14px system-ui}button{background:transparent;border:none;color:white;font:inherit;cursor:pointer;padding:0}#face,canvas{display:block;width:100%}canvas{height:min(63vw,calc(100vh - 56px));object-fit:contain}footer{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 12px}footer button{padding:7px 10px;border-radius:12px;background:#44365b;white-space:nowrap}'
  doc.head.append(style)
  const face = doc.createElement('button'),
    canvas = doc.createElement('canvas'),
    bar = doc.createElement('footer'),
    message = doc.createElement('span'),
    dock = doc.createElement('button')
  canvas.width = 760
  canvas.height = 480
  face.id = 'face'
  face.setAttribute('aria-label', petLabel)
  face.append(canvas)
  face.onclick = pet
  message.textContent = title
  message.setAttribute('role', 'status')
  dock.textContent = backLabel
  dock.onclick = back
  bar.append(message, dock)
  doc.body.replaceChildren(face, bar)
  child.addEventListener('pagehide', () => onClose(child), { once: true })
  return { child, canvas, message }
}
