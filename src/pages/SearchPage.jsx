import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Highlight from '../components/docs/Highlight'
import Kbd from '../components/Kbd/Kbd'
import { flatNavigation, navigation } from '../data/navigation'
import usePageMeta from '../hooks/usePageMeta'
import { countBySection, searchDocs } from '../lib/searchDocs'
import styles from './SearchPage.module.css'

const POPULAR = ['color', 'button', 'modal', 'tokens', 'accessibility', 'tabs']
const SECTION_NAMES = ['All', ...navigation.map((section) => section.label)]

export default function SearchPage() {
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''
  const section = params.get('section') ?? 'All'

  usePageMeta({
    title: 'Search',
    description:
      'Search the documentation: pages, components, tokens, and patterns.',
    path: '/search',
  })

  const counts = useMemo(
    () => ({
      All: searchDocs(flatNavigation, query).length,
      ...countBySection(flatNavigation, query, SECTION_NAMES.slice(1)),
    }),
    [query]
  )

  const results = useMemo(() => {
    const scoped =
      section === 'All'
        ? flatNavigation
        : flatNavigation.filter((item) => item.section === section)
    return searchDocs(scoped, query)
  }, [query, section])

  const grouped = useMemo(() => {
    const map = new Map()
    for (const item of results) {
      if (!map.has(item.section)) map.set(item.section, [])
      map.get(item.section).push(item)
    }
    return Array.from(map.entries())
  }, [results])

  const update = (nextQuery, nextSection = section) => {
    const next = new URLSearchParams()
    if (nextQuery.trim()) next.set('q', nextQuery)
    if (nextSection !== 'All') next.set('section', nextSection)
    setParams(next, { replace: true })
  }

  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <p className={styles.eyebrow}>Search</p>
        <h1 className={styles.title}>Find anything in the system.</h1>
        <p className={styles.lead}>
          Pages, components, tokens, and patterns - one index, keyboard first.
        </p>

        <div className={styles.searchBox}>
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden="true"
            className={styles.searchIcon}
          >
            <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.8" />
            <path
              d="M13.5 13.5L17 17"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>

          <input
            className={styles.input}
            value={query}
            onChange={(event) => update(event.target.value)}
            placeholder="Search the documentation…"
            aria-label="Search the documentation"
            autoFocus
            autoComplete="off"
            spellCheck="false"
          />

          {query ? (
            <button
              type="button"
              className={styles.clear}
              onClick={() => update('')}
              aria-label="Clear search"
            >
              <svg width="14" height="14" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M5 5L15 15M15 5L5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
          ) : (
            <span className={styles.shortcutHint}>
              <Kbd>Ctrl</Kbd>
              <Kbd>K</Kbd>
            </span>
          )}
        </div>

        <div className={styles.filters} role="group" aria-label="Filter by section">
          {SECTION_NAMES.map((name) => (
            <button
              key={name}
              type="button"
              className={`${styles.chip} ${section === name ? styles.chipActive : ''}`}
              aria-pressed={section === name}
              onClick={() => update(query, name)}
            >
              {name}
              <span className={styles.chipCount}>{counts[name] ?? 0}</span>
            </button>
          ))}
        </div>
      </header>

      {!query && (
        <div className={styles.popular}>
          <span className={styles.popularLabel}>Popular</span>
          <div className={styles.popularList}>
            {POPULAR.map((term) => (
              <button
                key={term}
                type="button"
                className={styles.popularChip}
                onClick={() => update(term)}
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      )}

      <p className={styles.summary} role="status" aria-live="polite">
        {query
          ? `${results.length} ${results.length === 1 ? 'page' : 'pages'} match “${query}”`
          : `Browse all ${results.length} documented pages`}
        {section !== 'All' ? ` in ${section}` : ''}
      </p>

      {results.length === 0 ? (
        <div className={styles.empty}>
          <span className={styles.emptyMark} aria-hidden="true">
            :(
          </span>
          <h2 className={styles.emptyTitle}>Nothing here yet.</h2>
          <p className={styles.emptyText}>
            No pages match “{query}”{section !== 'All' ? ` in ${section}` : ''}.
            Try a shorter word or clear the filters.
          </p>
          <div className={styles.emptyActions}>
            <button type="button" className={styles.emptyButton} onClick={() => update('', 'All')}>
              Reset search
            </button>
            <Link to="/components" className={styles.emptyLink}>
              Browse components
            </Link>
          </div>
        </div>
      ) : (
        <div className={styles.groups}>
          {grouped.map(([sectionName, items]) => (
            <section key={sectionName} className={styles.group} aria-labelledby={`group-${sectionName}`}>
              <h2 id={`group-${sectionName}`} className={styles.groupTitle}>
                {sectionName}
                <span className={styles.groupCount}>{items.length}</span>
              </h2>

              <ul className={styles.list}>
                {items.map((item) => (
                  <li key={item.path}>
                    <Link to={item.path} className={styles.result}>
                      <span className={styles.resultMain}>
                        <span className={styles.resultTitle}>
                          <Highlight text={item.label} query={query} />
                        </span>
                        <span className={styles.resultDesc}>
                          <Highlight text={item.description} query={query} />
                        </span>
                      </span>
                      <span className={styles.resultPath}>{item.path}</span>
                      <span className={styles.resultArrow} aria-hidden="true">
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  )
}
