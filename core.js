const Duet = (() => {
  // Retain only counts. A message ID is used for deduplication within this import.
  function library(onPrompt, base) {
    const seen = new Set(base?.seen),
      months = new Map(Array.from(base?.months ?? [], ([key, row]) => [key, row.slice()])),
      days = new Map(base?.days)
    let skipped = base?.skipped ?? 0,
      duplicates = base?.duplicates ?? 0
    function add(type, id, time, message) {
      const date = typeof time === 'number' ? new Date(time * 1000) : new Date(time || '')
      if (!Number.isFinite(+date) || date.getFullYear() < 2000 || date.getFullYear() > 2100) {
        skipped++
        return
      }
      if (id) {
        const key = type + ':' + id
        if (seen.has(key)) {
          duplicates++
          return
        }
        seen.add(key)
      }
      const month = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0')
      if (!months.has(month)) months.set(month, Array(12).fill(0))
      months.get(month)[Math.floor(date.getHours() / 2)]++
      const day = month + '-' + String(date.getDate()).padStart(2, '0')
      days.set(day, (days.get(day) ?? 0) + 1)
      if (onPrompt) {
        const content =
          type === 'chatgpt'
            ? message.content?.parts
            : type === 'claude'
              ? message.text || message.content
              : type === 'codex'
                ? message.message
                : message.content
        const text = Array.isArray(content)
          ? content
              .map((part) =>
                typeof part === 'string'
                  ? part
                  : part?.type === 'text' && typeof part.text === 'string'
                    ? part.text
                    : '',
              )
              .join(' ')
          : content
        if (typeof text === 'string' && text.trim()) onPrompt(month, text.trim())
      }
    }
    function record(r) {
      if (!r || typeof r !== 'object') {
        skipped++
        return
      }
      if (r.mapping && typeof r.mapping === 'object') {
        // DeepSeek exports a tree without a selected leaf. IDs restart in each chat.
        if (
          !Object.hasOwn(r, 'current_node') &&
          !Array.isArray(r.mapping) &&
          typeof r.id === 'string' &&
          r.id.trim()
        ) {
          let recognized = false
          for (const [node, item] of Object.entries(r.mapping)) {
            const msg = item?.message
            if (!Array.isArray(msg?.fragments)) continue
            recognized = true
            const requests = msg.fragments.filter(
              (f) => f?.type === 'REQUEST' && typeof f.content === 'string' && f.content.trim(),
            )
            if (!requests.length) continue
            const stamp = msg.inserted_at
            if (typeof stamp !== 'string' || !/^\d{4}-\d\d-\d\d[T ]\d\d:\d\d/.test(stamp)) {
              skipped++
              continue
            }
            add(
              'deepseek',
              JSON.stringify([r.id, node]),
              stamp,
              onPrompt ? { content: requests.map((f) => f.content) } : null,
            )
          }
          if (recognized) return
        }
        // Only count the visible branch when current_node is present.
        const nodes = r.mapping,
          visited = new Set()
        let key = r.current_node
        if (!key || !Object.hasOwn(nodes, key)) {
          skipped++
          return
        }
        while (key && Object.hasOwn(nodes, key) && !visited.has(key)) {
          visited.add(key)
          const m = nodes[key]?.message
          if (m?.author?.role === 'user' && !m.metadata?.is_visually_hidden_from_conversation)
            add('chatgpt', m.id || key, m.create_time, m)
          key = nodes[key]?.parent
        }
      } else if (Array.isArray(r.chat_messages)) {
        for (const m of r.chat_messages)
          if (m?.sender === 'human') add('claude', m.uuid, m.created_at, m)
      } else if (r.type === 'event_msg' && r.payload?.type === 'user_message') {
        add('codex', r.payload.id, r.timestamp, r.payload)
      } else if (
        r.type === 'user' &&
        r.message?.role === 'user' &&
        !r.isMeta &&
        !r.isSidechain &&
        !r.isCompactSummary
      ) {
        const c = r.message.content
        if (
          typeof c === 'string' ||
          (Array.isArray(c) &&
            c.some((v) => v?.type === 'text') &&
            !c.some((v) => v?.type === 'tool_result'))
        )
          add('claudecode', r.uuid, r.timestamp, r.message)
      }
    }
    function ingest(raw) {
      const text = raw.trim()
      if (text.startsWith('[')) {
        const list = JSON.parse(text)
        list.forEach(record)
      } else {
        let row
        try {
          row = JSON.parse(text)
        } catch {
          for (const line of text.split(/\r?\n/)) {
            if (!line.trim()) continue
            try {
              record(JSON.parse(line))
            } catch {
              skipped++
            }
          }
          return
        }
        record(row)
      }
    }
    // A preview must never advance the original counters or replay text callbacks.
    function fork() {
      return library(undefined, { seen, months, days, skipped, duplicates })
    }
    function ingestLine(line) {
      const event = JSON.parse(line)
      if (
        !event ||
        typeof event !== 'object' ||
        Array.isArray(event) ||
        typeof event.type !== 'string'
      )
        throw Error('event')
      record(event)
    }
    return { months, days, ingest, ingestLine, fork, summary: () => ({ skipped, duplicates }) }
  }
  const sum = (a) => a.reduce((n, x) => n + x, 0)
  function aggregate(months, prefix = '') {
    const counts = Array(12).fill(0)
    for (const [key, row] of months)
      if (key.startsWith(prefix)) row.forEach((v, i) => (counts[i] += v))
    return counts
  }
  function quantize(counts) {
    if (
      counts.length !== 12 ||
      !sum(counts) ||
      counts.some((x) => !Number.isSafeInteger(x) || x < 0)
    )
      throw Error('empty')
    const peak = Math.max(...counts)
    return counts.map((x) => Math.round((x * 15) / peak))
  }
  function checksum(s) {
    let v = 23
    for (const c of s) v = (v * 31 + c.charCodeAt(0)) % 251
    return v.toString(16).padStart(2, '0').toUpperCase()
  }
  function encode(bins) {
    const s = bins
      .map((x) => x.toString(16))
      .join('')
      .toUpperCase()
    return 'PD1-' + s + '-' + checksum(s)
  }
  function decode(code) {
    const m = /^PD1-([0-9A-F]{12})-([0-9A-F]{2})$/.exec(code.trim().toUpperCase())
    if (!m || !m[1].includes('F') || checksum(m[1]) !== m[2]) throw Error('invalid')
    return Array.from(m[1], (x) => parseInt(x, 16))
  }
  function overlap(a, b) {
    const sa = sum(a),
      sb = sum(b)
    return Math.round(100 * sum(a.map((v, i) => Math.min(v / sa, b[i] / sb))))
  }
  function previous(key) {
    const [y, m] = key.split('-').map(Number)
    return m === 1 ? y - 1 + '-12' : y + '-' + String(m - 1).padStart(2, '0')
  }
  // A calendar year, never a rolling window. Keep empty months distinct
  // from observed ones so sparse exports do not imply a change in habits.
  function yearly(months, year) {
    if (!/^\d{4}$/.test(year)) throw Error('year')
    const totals = Array.from({ length: 12 }, (_, i) => {
      const values = months.get(year + '-' + String(i + 1).padStart(2, '0'))
      return values ? sum(values) : null
    })
    const counts = aggregate(months, year + '-')
    const total = sum(counts)
    if (!total) throw Error('empty')
    const peak = Math.max(...totals)
    const topCount = Math.max(...counts)
    const peakHours = counts.flatMap((n, i) => (n === topCount ? [2 * i] : []))
    const first = totals.findIndex((v) => v > 0)
    const last = totals.findLastIndex((v) => v > 0)
    // Compare the two observed endpoints even when the export has gaps.
    const track = (i) => quantize(months.get(year + '-' + String(i + 1).padStart(2, '0')))
    const pair = first === last ? null : [track(first), track(last)]
    return {
      year,
      duet: pair && { start: pair[0], end: pair[1], overlap: overlap(...pair) },
      totals,
      monthBins: quantize(totals.map((n) => n ?? 0)),
      total,
      counts,
      first,
      last,
      active: totals.filter((v) => v > 0).length,
      peakMonths: totals.flatMap((v, i) => (v === peak ? [i] : [])),
      peakHours,
      peakHour: peakHours[0],
      bins: quantize(counts),
    }
  }
  return { library, sum, aggregate, quantize, encode, decode, overlap, previous, yearly }
})()
if (typeof module !== 'undefined') module.exports = Duet
