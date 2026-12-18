// Only one read may be active. Every stop invalidates pending results.
function createLogWatch(preview, notify, interval = 15000) {
  let epoch = 0,
    timer,
    active = false,
    busy = false
  function stop() {
    epoch++
    clearInterval(timer)
    active = false
    busy = false
  }
  function start(base) {
    stop()
    active = true
    const token = epoch
    let stamp
    async function check() {
      if (!active || busy || token !== epoch) return
      busy = true
      try {
        const file = await base.handle.getFile()
        if (token !== epoch) return
        const next = file.size + ':' + file.lastModified
        if (stamp === next && file.lastModified) return
        const result = await preview(file, base)
        if (token !== epoch) return
        stamp = next
        notify(result.unchanged ? { status: 'watching' } : { status: 'ready', added: result.added })
      } catch (err) {
        if (token !== epoch) return
        if (
          err.message === 'changed' ||
          err.message === 'large' ||
          err.name === 'NotAllowedError' ||
          err.name === 'NotFoundError'
        ) {
          stop()
          notify({
            status:
              err.message === 'changed' ? 'changed' : err.message === 'large' ? 'large' : 'denied',
          })
        } else notify({ status: 'retry' })
      } finally {
        if (token === epoch) busy = false
      }
    }
    timer = setInterval(check, interval)
    return check()
  }
  return { stop, start, active: () => active }
}
if (typeof module !== 'undefined') module.exports = createLogWatch
