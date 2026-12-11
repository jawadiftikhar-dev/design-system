import { useEffect, useState } from 'react'

/**
 * Tracks which section is currently in view for a table of contents.
 */
export default function useScrollSpy(ids, rootMargin = '0px 0px -65% 0px') {
  const [activeId, setActiveId] = useState(ids[0] ?? null)
  const key = ids.join('|')

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined

    const sectionIds = key ? key.split('|') : []
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (elements.length === 0) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top
          )
        if (visible[0]) setActiveId(visible[0].target.id)
      },
      { rootMargin, threshold: 0 }
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [key, rootMargin])

  return activeId
}
