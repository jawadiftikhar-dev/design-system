/**
 * Ranked, multi-term search over the documentation registry.
 */
export function searchDocs(items, query) {
  const needle = query.trim().toLowerCase()
  if (!needle) return items

  const terms = needle.split(/\s+/).filter(Boolean)

  return items
    .map((item) => {
      const label = item.label.toLowerCase()
      const description = (item.description ?? '').toLowerCase()
      const haystack = `${label} ${description} ${item.keywords ?? ''} ${
        item.path
      } ${item.section}`.toLowerCase()

      if (!terms.every((term) => haystack.includes(term))) return null

      let score = 0
      if (label === needle) score += 20
      else if (label.startsWith(needle)) score += 12
      else if (label.includes(needle)) score += 8
      if (description.includes(needle)) score += 3
      if ((item.keywords ?? '').toLowerCase().includes(needle)) score += 1

      return { item, score }
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score || a.item.label.localeCompare(b.item.label))
    .map((entry) => entry.item)
}

export function countBySection(items, query, sections) {
  const counts = {}
  for (const section of sections) {
    counts[section] = searchDocs(
      items.filter((item) => item.section === section),
      query
    ).length
  }
  return counts
}
