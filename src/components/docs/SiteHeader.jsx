import { Link } from 'react-router-dom'
import { SITE } from '../../data/site'
import Kbd from '../Kbd/Kbd'
import ThemeToggle from '../ThemeToggle/ThemeToggle'
import BrandMark from './BrandMark'
import styles from './SiteHeader.module.css'

export default function SiteHeader({ onOpenSearch, onToggleMenu, menuOpen }) {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/" className={styles.brand} aria-label="Design System home">
          <BrandMark size={30} />
          <span className={styles.wordmark}>
            <span className={styles.name}>Design System</span>
            <span className={styles.version}>v{SITE.version.split('.')[0]}.{SITE.version.split('.')[1]}</span>
          </span>
        </Link>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.searchButton}
            onClick={onOpenSearch}
            aria-label="Search documentation"
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.8" />
              <path
                d="M13.5 13.5L17 17"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
            <span className={styles.searchLabel}>Search documentation…</span>
            <Kbd className={styles.searchKbd}>Ctrl K</Kbd>
          </button>

          <a
            className={styles.download}
            href={SITE.repo}
            target="_blank"
            rel="noreferrer"
            aria-label="Download on GitHub"
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M10 3v9m0 0l3.5-3.5M10 12L6.5 8.5M4 14.5v1.5a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-1.5"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className={styles.downloadLabel}>Download</span>
          </a>

          <ThemeToggle showLabel={false} />

          <button
            type="button"
            className={styles.menuButton}
            onClick={onToggleMenu}
            aria-expanded={menuOpen}
            aria-controls="docs-sidebar"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          >
            {menuOpen ? (
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M5 5L15 15M15 5L5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M3 6H17M3 10H17M3 14H11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </header>
  )
}
