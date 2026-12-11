import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useNavigate } from 'react-router-dom'
import { flatNavigation } from '../../data/navigation'
import { searchDocs } from '../../lib/searchDocs'
import Kbd from '../Kbd/Kbd'
import Highlight from './Highlight'
import styles from './SearchPalette.module.css'

const SUGGESTIONS = ['color', 'button', 'modal', 'tokens', 'accessibility']

export default function SearchPalette({ onClose }) {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef(null)
  const previousFocusRef = useRef(null)
  const navigate = useNavigate()

  const results = useMemo(() => searchDocs(flatNavigation, query), [query])

  const groups = useMemo(() => {
    const map = new Map()
    results.forEach((item, index) => {
      if (!map.has(item.section)) map.set(item.section, [])
      map.get(item.section).push({ item, index })
    })
    return Array.from(map.entries())
  }, [results])

  // Manage focus and background inertness while the palette is mounted.
  useEffect(() => {
    previousFocusRef.current = document.activeElement
    const root = document.getElementById('root')
    root?.setAttribute('inert', '')

    const frame = requestAnimationFrame(() => inputRef.current?.focus())

    return () => {
      cancelAnimationFrame(frame)
      root?.removeAttribute('inert')
      previousFocusRef.current?.focus?.()
    }
  }, [])

  const goTo = (path) => {
    navigate(path)
    onClose()
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      onClose()
      return
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActiveIndex((index) =>
        results.length ? Math.min(index + 1, results.length - 1) : 0
      )
      return
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex((index) => Math.max(index - 1, 0))
      return
    }

    if (event.key === 'Enter' && results[activeIndex]) {
      event.preventDefault()
      goTo(results[activeIndex].path)
    }
  }

  return createPortal(
    <div
      className={styles.overlay}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        className={styles.palette}
        role="dialog"
        aria-modal="true"
        aria-label="Search documentation"
        onKeyDown={handleKeyDown}
      >
        <div className={styles.searchRow}>
          <svg
            width="17"
            height="17"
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
            ref={inputRef}
            className={styles.input}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setActiveIndex(0)
            }}
            placeholder="Search pages, components, tokens…"
            aria-label="Search documentation"
            role="combobox"
            aria-expanded="true"
            aria-controls="search-results"
            aria-autocomplete="list"
            aria-activedescendant={
              results[activeIndex]
                ? `search-option-${activeIndex}`
                : undefined
            }
            autoComplete="off"
            spellCheck="false"
          />

          <button
            type="button"
            className={styles.esc}
            onClick={onClose}
            aria-label="Close search"
          >
            Esc
          </button>
        </div>

        <div
          id="search-results"
          role="listbox"
          aria-label="Search results"
          className={styles.results}
        >
          {results.length === 0 && (
            <div className={styles.empty}>
              <p className={styles.emptyTitle}>No pages match “{query}”.</p>
              <p className={styles.emptyHint}>Try a broader word, or one of these:</p>
              <div className={styles.suggestions}>
                {SUGGESTIONS.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    className={styles.suggestion}
                    onClick={() => {
                      setQuery(suggestion)
                      setActiveIndex(0)
                      inputRef.current?.focus()
                    }}
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}

          {groups.map(([section, entries]) => (
            <div key={section} className={styles.group} role="group" aria-label={section}>
              <p className={styles.groupLabel}>{section}</p>
              {entries.map(({ item, index }) => (
                <div
                  key={item.path}
                  id={`search-option-${index}`}
                  role="option"
                  aria-selected={index === activeIndex}
                  className={`${styles.result} ${
                    index === activeIndex ? styles.resultActive : ''
                  }`}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => goTo(item.path)}
                >
                  <span className={styles.resultMarker} aria-hidden="true">
                    {item.section.slice(0, 2).toUpperCase()}
                  </span>
                  <span className={styles.resultMain}>
                    <span className={styles.resultLabel}>
                      <Highlight text={item.label} query={query} />
                    </span>
                    <span className={styles.resultDesc}>
                      <Highlight text={item.description} query={query} />
                    </span>
                  </span>
                  <span className={styles.resultPath} aria-hidden="true">
                    {item.path}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className={styles.footer}>
          <div className={styles.hints}>
            <span>
              <Kbd>↑</Kbd> <Kbd>↓</Kbd> Navigate
            </span>
            <span>
              <Kbd>↵</Kbd> Open
            </span>
            <span>
              <Kbd>Esc</Kbd> Close
            </span>
          </div>
          <button
            type="button"
            className={styles.viewAll}
            onClick={() => {
              navigate(query ? `/search?q=${encodeURIComponent(query)}` : '/search')
              onClose()
            }}
          >
            Full search <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </div>,
    document.body
  )
}
