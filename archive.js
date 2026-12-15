// Read only the central directory and conversation entries. No extraction to disk.
const ChatArchive = (() => {
  const maxBytes = 32 * 1024 * 1024
  const crcTable = Array.from({ length: 256 }, (_, i) => {
    let v = i
    for (let j = 0; j < 8; j++) v = (v >>> 1) ^ (v & 1 ? 0xedb88320 : 0)
    return v
  })
  const fail = (reason = 'invalidZip') => {
    throw new Error(reason)
  }
  async function view(file, offset, length) {
    if (offset < 0 || offset + length > file.size) fail()
    return new DataView(await file.slice(offset, offset + length).arrayBuffer())
  }

  async function entries(file, budget) {
    // ZIP end record plus the longest permitted comment.
    const length = Math.min(file.size, 65557)
    const tail = await view(file, file.size - length, length)
    let p = length - 22
    while (p >= 0) {
      if (tail.getUint32(p, true) === 0x06054b50 && p + 22 + tail.getUint16(p + 20, true) === length)
        break
      p--
    }
    if (p < 0) fail()
    const count = tail.getUint16(p + 10, true)
    const size = tail.getUint32(p + 12, true)
    const start = tail.getUint32(p + 16, true)
    if (
      tail.getUint32(p + 4, true) ||
      tail.getUint16(p + 8, true) !== count ||
      count === 65535 ||
      size > 16 * 1024 * 1024 ||
      start === 0xffffffff
    )
      fail('unsupportedZip')
    if (start + size > file.size - length + p) fail()
    const dir = await view(file, start, size)
    const result = []
    let offset = 0
    for (let i = 0; i < count; i++) {
      if (offset + 46 > size || dir.getUint32(offset, true) !== 0x02014b50) fail()
      const short = (j) => dir.getUint16(offset + j, true)
      const long = (j) => dir.getUint32(offset + j, true)
      const next = offset + 46 + short(28) + short(30) + short(32)
      if (next > size) fail()
      const name = new TextDecoder().decode(new Uint8Array(dir.buffer, offset + 46, short(28)))
      if (/(^|\/)conversations(?:[-_]\d+)?\.json$/i.test(name) && !name.startsWith('__MACOSX/')) {
        if (short(8) & 1 || ![0, 8].includes(short(10)) || short(34)) fail('unsupportedZip')
        if (long(24) > budget || long(20) > maxBytes + 65536 || result.length >= 512) fail('large')
        budget -= long(24)
        result.push({
          method: short(10),
          crc: long(16),
          packed: long(20),
          bytes: long(24),
          local: long(42),
          end: start,
          name,
        })
      }
      offset = next
    }
    if (!result.length) fail('missingZip')
    return result
  }

  async function read(file, entry) {
    const h = await view(file, entry.local, 30)
    if (
      h.getUint32(0, true) !== 0x04034b50 ||
      h.getUint16(8, true) !== entry.method ||
      h.getUint16(6, true) & 1
    )
      fail()
    const len = h.getUint16(26, true)
    const pos = entry.local + 30 + len + h.getUint16(28, true)
    if (pos + entry.packed > entry.end) fail()
    const name = new TextDecoder().decode(await view(file, entry.local + 30, len))
    if (name !== entry.name) fail()
    let stream = file.slice(pos, pos + entry.packed).stream()
    if (entry.method === 8) {
      let decoder
      try {
        decoder = new DecompressionStream('deflate-raw')
      } catch {
        fail('unsupportedZip')
      }
      stream = stream.pipeThrough(decoder)
    }
    const out = new Uint8Array(entry.bytes)
    let used = 0,
      crc = -1
    const reader = stream.getReader()
    try {
      while (true) {
        const { value, done } = await reader.read()
        if (done) break
        if (used + value.length > out.length) fail()
        out.set(value, used)
        used += value.length
        for (const byte of value) crc = (crc >>> 8) ^ crcTable[(crc ^ byte) & 255]
      }
    } catch {
      await reader.cancel().catch(() => {})
      fail()
    }
    if (used !== out.length || (crc ^ -1) >>> 0 !== entry.crc) fail()
    return new TextDecoder().decode(out)
  }

  // Preflight all sources before decoding, even in a mixed ZIP + JSON selection.
  async function* texts(files) {
    const jobs = []
    let budget = maxBytes
    for (const file of files) {
      if (/\.zip$/i.test(file.name)) {
        for (const entry of await entries(file, budget)) {
          jobs.push({ file, entry })
          budget -= entry.bytes
        }
      } else {
        if (file.size > budget) fail('large')
        budget -= file.size
        jobs.push({ file })
      }
    }
    for (const { file, entry } of jobs) yield entry ? await read(file, entry) : await file.text()
  }
  return { texts }
})()
if (typeof module !== 'undefined') module.exports = ChatArchive
