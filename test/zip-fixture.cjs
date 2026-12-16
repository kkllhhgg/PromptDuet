const zlib = require('node:zlib')

// Small deterministic ZIP with real DEFLATE and CRC for importer and browser tests.
function zip(rows, comment = '') {
  const local = [],
    directory = []
  let pos = 0
  for (const { name, text, method = 8, corrupt = false, encrypted = false, size } of rows) {
    const path = Buffer.from(name),
      data = Buffer.from(text)
    const packed = method === 8 ? zlib.deflateRawSync(data) : data
    const h = Buffer.alloc(30)
    h.writeUInt32LE(0x04034b50)
    h.writeUInt16LE(20, 4)
    h.writeUInt16LE(encrypted ? 1 : 0, 6)
    h.writeUInt16LE(method, 8)
    h.writeUInt32LE((zlib.crc32(data) ^ Number(corrupt)) >>> 0, 14)
    h.writeUInt32LE(packed.length, 18)
    h.writeUInt32LE(size ?? data.length, 22)
    h.writeUInt16LE(path.length, 26)
    const c = Buffer.alloc(46)
    c.writeUInt32LE(0x02014b50)
    c.writeUInt16LE(20, 4)
    h.copy(c, 6, 4, 30)
    c.writeUInt32LE(pos, 42)
    local.push(h, path, packed)
    directory.push(c, path)
    pos += h.length + path.length + packed.length
  }
  const end = Buffer.alloc(22)
  end.writeUInt32LE(0x06054b50)
  end.writeUInt16LE(rows.length, 8)
  end.writeUInt16LE(rows.length, 10)
  end.writeUInt32LE(Buffer.concat(directory).length, 12)
  end.writeUInt32LE(pos, 16)
  end.writeUInt16LE(Buffer.byteLength(comment), 20)
  return Buffer.concat([...local, ...directory, end, Buffer.from(comment)])
}
module.exports = zip
