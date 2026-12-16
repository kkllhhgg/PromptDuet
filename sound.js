const Score = (() => {
  const rate = 24000,
    duration = 12
  // 24 beats at 120 BPM. Each two-hour bucket gets one second of the record.
  function mix(a, b) {
    const n = rate * duration
    const left = new Float32Array(n),
      right = new Float32Array(n)
    let seed = 1091
    const noise = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 2147483648 - 1
    const tau = Math.PI * 2
    function voice(start, len, gain, pan, fn) {
      const offset = Math.round(start * rate)
      for (let i = 0; i < len * rate; i++) {
        const t = i / rate
        const frame = (i + offset) % n
        const v = fn(t) * gain * Math.min(1, i / 80, (len * rate - i) / 180)
        left[frame] += v * (1 - pan)
        right[frame] += v * (1 + pan)
      }
    }
    function bell(start, note, gain, pan) {
      const f = 440 * 2 ** ((note - 69) / 12) * tau
      voice(
        start,
        1.6,
        gain,
        pan,
        (t) =>
          (Math.sin(f * t + 0.65 * Math.sin(2 * f * t) * Math.exp(-8 * t)) +
            0.16 * Math.sin(2.005 * f * t)) *
          Math.exp(-3 * t),
      )
    }
    // Dm9, Bbmaj7, Fmaj9, C6. Notes of each melody are chord tones.
    const chords = [
      [38, 53, 57, 60, 64, 65, 69, 72],
      [34, 53, 58, 62, 65, 69, 70, 74],
      [41, 53, 57, 60, 64, 67, 69, 72],
      [36, 52, 55, 60, 64, 67, 69, 72],
    ]
    for (let i = 0; i < 12; i++) {
      const chord = chords[Math.floor(i / 3)]
      const main = a[i] / 15,
        guest = b ? b[i] / 15 : 0
      const energy = Math.max(main, guest)
      if (i % 3 === 0) {
        chord.slice(1, 5).forEach((note, k) => {
          const f = tau * 440 * 2 ** ((note - 69) / 12)
          voice(
            i + k * 0.028,
            3.4,
            0.04,
            (k - 1.5) * 0.23,
            (t) => Math.sin(t * f) * Math.min(1, t * 6) * Math.exp(-0.78 * t),
          )
        })
      }
      voice(
        i,
        0.4,
        0.115 + energy * 0.09,
        0,
        (t) => Math.sin(tau * (48 * t + 1.75 * (1 - Math.exp(-35 * t)))) * Math.exp(-11 * t),
      )
      voice(i + 0.5, 0.18, 0.056, 0, (t) => noise() * Math.exp(-25 * t))
      for (let j = 0; j < 4; j++)
        voice(
          i + 0.25 * j + 0.018 * (j % 2),
          0.055,
          0.018 + 0.026 * energy,
          j % 2 ? 0.36 : -0.36,
          (t) => noise() * Math.exp(-57 * t),
        )
      bell(i, chord[0], 0.11 + energy * 0.04, 0)
      if (main) {
        bell(i + 0.015, chord[1 + Math.round(main * 5)], 0.09 + 0.13 * main, -0.38)
        if (main > 0.45) bell(i + 0.395, chord[2 + Math.round(main * 4)], 0.108, -0.21)
      }
      if (guest) {
        bell(i + 0.26, chord[1 + Math.round(guest * 5)] + 12, 0.075 + 0.11 * guest, 0.38)
        if (guest > 0.45) bell(i + 0.77, chord[2 + Math.round(guest * 4)] + 12, 0.08, 0.19)
      }
    }
    for (const ch of [left, right]) {
      const dry = ch.slice()
      for (let i = 0; i < n; i++)
        ch[i] =
          0.88 *
          Math.tanh((dry[i] + 0.22 * dry[(i + n - 9000) % n] + 0.1 * dry[(i + n - 18000) % n]) * 1.55)
    }
    return [left, right]
  }
  function wav(channels) {
    const frames = channels[0].length
    const buffer = new ArrayBuffer(44 + frames * 4),
      d = new DataView(buffer)
    function str(i, s) {
      ;[...s].forEach((c, k) => d.setUint8(i + k, c.charCodeAt(0)))
    }
    const u16 = (i, v) => d.setUint16(i, v, true),
      u32 = (i, v) => d.setUint32(i, v, true)
    str(0, 'RIFF')
    u32(4, buffer.byteLength - 8)
    str(8, 'WAVEfmt ')
    u32(16, 16)
    u16(20, 1)
    u16(22, 2)
    u32(24, rate)
    u32(28, rate * 4)
    u16(32, 4)
    u16(34, 16)
    str(36, 'data')
    u32(40, frames * 4)
    for (let i = 0; i < frames; i++)
      for (let c = 0; c < 2; c++)
        d.setInt16(44 + 4 * i + 2 * c, Math.round(channels[c][i] * 32767), true)
    return buffer
  }
  // Two scenes share a 12s solo. The next movement uses a second per month.
  // With two or more months the final movement pairs their endpoint melodies.
  function annual(report) {
    const parts = [mix(report.bins), mix(report.monthBins)]
    if (report.duet) parts.push(mix(report.duet.start, report.duet.end))
    const frames = rate * duration
    const channels = [0, 1].map((side) => {
      const track = new Float32Array(frames * parts.length)
      parts.forEach((pair, index) => {
        const start = frames * index
        track.set(pair[side], start)
        // Five milliseconds at the joins to avoid a discontinuity.
        for (let i = 0; i < rate * 0.005; i++) {
          const gain = i / (rate * 0.005)
          track[start + i] *= gain
          track[start + frames - 1 - i] *= gain
        }
      })
      return track
    })
    return wav(channels)
  }
  return { rate, duration, mix, wav, annual }
})()
if (typeof module !== 'undefined') module.exports = Score
