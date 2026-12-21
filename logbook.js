// One manually selected append-only JSONL source. Keep no File or raw lines after preview.
const Logbook = ((duet) => {
  const limit = 32 * 1024 * 1024
  async function digest(bytes) {
    const hash = await crypto.subtle.digest('SHA-256', bytes)
    return Array.from(new Uint8Array(hash), (n) => n.toString(16).padStart(2, '0')).join('')
  }
  async function preview(file, base) {
    if (file.size > limit) throw Error('large')
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone
    const offset = base?.size ?? 0
    if (file.size < offset || (base && zone !== base.zone)) throw Error('changed')
    const bytes = new Uint8Array(await file.arrayBuffer())
    if (base) {
      if ((await digest(bytes.subarray(0, offset))) !== base.hash) throw Error('changed')
      if (bytes.length === offset) return { unchanged: true }
      if (bytes[offset - 1] !== 10 && bytes[offset] !== 10 && bytes[offset] !== 13)
        throw Error('changed')
    }
    const lib = base ? base.lib.fork() : duet.library()
    const tail = new TextDecoder('utf-8', { fatal: true }).decode(bytes.subarray(offset))
    for (const line of tail.split('\n')) if (line.trim()) lib.ingestLine(line)
    if (!lib.months.size) throw Error('empty')
    const total = duet.sum(duet.aggregate(lib.months))
    const prior = base?.lib
    const previous = duet.aggregate(prior?.months ?? new Map())
    const slots = duet.aggregate(lib.months).map((n, i) => n - previous[i])
    const changedDays = [...lib.days].filter(([day, n]) => n > (prior?.days.get(day) ?? 0))
    const duplicates = lib.summary().duplicates - (prior?.summary().duplicates ?? 0)
    return {
      delta: { slots, days: changedDays.length, duplicates },
      lib,
      zone,
      total,
      added: total - (base?.total ?? 0),
      size: bytes.length,
      hash: await digest(bytes),
    }
  }
  return { preview }
})(typeof module === 'undefined' ? Duet : require('./core.js'))
if (typeof module !== 'undefined') module.exports = Logbook
