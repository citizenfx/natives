const normalize = (value) =>
  value
    .toLowerCase()
    .replace(/_/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

const isHash = (value) => /^0x[0-9a-f]{16}$/i.test(value)

/**
 * Builds a small searchable projection of every native once, so typing in the
 * search box only scans strings instead of walking the full documents.
 */
export function buildSearchIndex(items) {
  return items.map((native) => {
    const hashes = [...native.hashes, ...native.aliases.filter(isHash)].map((hash) => hash.toLowerCase())

    return {
      native,
      name: normalize(native.name),
      ns: native.ns.toLowerCase(),
      hashes,
      text: normalize(
        [
          native.signature,
          native.description,
          native.returns,
          ...native.params.map((param) => `${param.name} ${param.description}`),
        ].join(' '),
      ),
    }
  })
}

export function searchNatives(index, rawQuery) {
  const search = normalize(rawQuery)
  if (!search) return index.map((entry) => entry.native)

  const tokens = search.split(' ').filter(Boolean)
  const matches = []

  for (const entry of index) {
    let score = 0
    let matched = true

    if (entry.name === search) score += 1000
    else if (entry.name.startsWith(search)) score += 500
    else if (entry.name.includes(search)) score += 250

    for (const token of tokens) {
      let tokenScore = 0

      if (entry.name === token) tokenScore = 220
      else if (entry.name.startsWith(token)) tokenScore = 140
      else if (entry.name.split(' ').includes(token)) tokenScore = 110
      else if (entry.name.includes(token)) tokenScore = 70

      if (!tokenScore && entry.hashes.some((hash) => hash.includes(token))) tokenScore = 120
      if (!tokenScore && entry.ns === token) tokenScore = 40
      if (!tokenScore && entry.text.includes(token)) tokenScore = 10

      if (!tokenScore) {
        matched = false
        break
      }
      score += tokenScore
    }

    if (matched) matches.push({ native: entry.native, score })
  }

  matches.sort((a, b) => b.score - a.score || a.native.name.localeCompare(b.native.name))
  return matches.map((match) => match.native)
}
