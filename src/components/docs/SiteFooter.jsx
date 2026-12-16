import { Link } from 'react-router-dom'
import { navigation } from '../../data/navigation'
import { SITE } from '../../data/site'
import BrandMark from './BrandMark'
import styles from './SiteFooter.module.css'

const CURRENT_YEAR = new Date().getFullYear()

export default function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.brandBlock}>
            <Link to="/" className={styles.brand} aria-label="Design System home">
              <BrandMark size={26} />
              <span>Design System</span>
            </Link>
            <p className={styles.blurb}>
              Free, open-source tokens and accessible React primitives. Download
              the source, read every rule, make it yours.
            </p>
            <div className={styles.brandActions}>
              <a
                className={styles.downloadButton}
                href={SITE.repo}
                target="_blank"
                rel="noreferrer"
              >
                Download on GitHub
              </a>
              <a
                className={styles.sourceLink}
                href={SITE.repo}
                target="_blank"
                rel="noreferrer"
              >
                View source
              </a>
            </div>
            <p className={styles.note}>
              This page is rendered with the same tokens it documents.
            </p>
          </div>

          <nav className={styles.columns} aria-label="Footer">
            {navigation.map((section) => (
              <div key={section.label} className={styles.column}>
                <p className={styles.columnLabel}>{section.label}</p>
                <ul>
                  {/* Footer columns stay short: five links max, index first. */}
                  {section.items.slice(0, 5).map((item) => (
                    <li key={item.path}>
                      <Link to={item.path} className={styles.link}>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className={styles.bottom}>
          <span>© {CURRENT_YEAR} Design System</span>
          <span className={styles.credit}>
            Built by{' '}
            <a
              href={SITE.author.website}
              target="_blank"
              rel="noreferrer"
              className={styles.creditLink}
            >
              {SITE.author.name}
            </a>
          </span>
          <span className={styles.bottomMeta}>React 19 · Vite 8 · CSS Modules</span>
          <span className={styles.bottomLinks}>
            <a href={SITE.author.website} target="_blank" rel="noreferrer">
              jawadiftikhar.com
            </a>
            <span aria-hidden="true">·</span>
            <a href={SITE.repo} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <span aria-hidden="true">·</span>
            <a href={SITE.repo} target="_blank" rel="noreferrer">
              Download
            </a>
                <a href="https://docs.jawadiftikhar.com/docs/design-system.html">Documentation</a>
          </span>
        </div>
      </div>
    </footer>
  )
}
