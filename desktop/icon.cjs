// A 64px Windows BGRA icon, also used as the browser app icon.
const size = 64,
  stride = size * 4
const ico = Buffer.alloc(22 + 40 + size * stride + (size * size) / 8)
ico.writeUInt16LE(1, 2)
ico.writeUInt16LE(1, 4)
ico[6] = ico[7] = size
ico.writeUInt16LE(1, 10)
ico.writeUInt16LE(32, 12)
ico.writeUInt32LE(ico.length - 22, 14)
ico.writeUInt32LE(22, 18)
ico.writeUInt32LE(40, 22)
ico.writeUInt32LE(size, 26)
ico.writeUInt32LE(2 * size, 30)
ico.writeUInt16LE(1, 34)
ico.writeUInt16LE(32, 36)
for (let y = 0; y < size; y++)
  for (let x = 0; x < size; x++) {
    const a = x - 31.5,
      b = y - 31.5,
      r = Math.hypot(a, b)
    const inside = Math.hypot(Math.max(0, Math.abs(a) - 18), Math.max(0, Math.abs(b) - 18)) <= 14
    let color = r < 26 ? 0x19152c : 0xc9aaff
    if (r > 20 && r < 22) color = 0x574473
    if (
      [6, 13, 9, 15, 5].some(
        (h, i) => Math.hypot(a - (i - 2) * 6, Math.max(0, Math.abs(b) - h)) <= 2,
      )
    )
      color = 0xd4fb70
    if (inside) ico.writeUInt32LE(color + 0xff000000, 62 + (63 - y) * stride + x * 4)
    else ico[62 + size * stride + (63 - y) * 8 + (x >> 3)] |= 128 >> x % 8
  }
module.exports = ico
