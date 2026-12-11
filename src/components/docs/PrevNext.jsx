import { Link, useLocation } from 'react-router-dom'
import { findNavigationIndex, flatNavigation } from '../../data/navigation'
import styles from './PrevNext.module.css'

export default function PrevNext() {
  const { pathname } = useLocation()
  const index = findNavigationIndex(pathname)

  if (index === -1) return null

  const previous = flatNavigation[index - 1]
  const next = flatNavigation[index + 1]

  if (!previous && !next) return null

  return (
    <nav className={styles.nav} aria-label="Documentation pagination">
      {previous ? (
        <Link to={previous.path} className={styles.card}>
          <span className={styles.direction}>← Previous</span>
          <span className={styles.label}>{previous.label}</span>
        </Link>
      ) : (
        <span />
      )}

      {next && (
        <Link to={next.path} className={`${styles.card} ${styles.next}`}>
          <span className={styles.direction}>Next →</span>
          <span className={styles.label}>{next.label}</span>
        </Link>
      )}
    </nav>
  )
}
