import { NavLink } from 'react-router-dom'
import { navigation } from '../../data/navigation'
import styles from './DocsSidebar.module.css'

export default function DocsSidebar({ open, onClose }) {
  return (
    <>
      <div
        className={`${styles.backdrop} ${open ? styles.backdropOpen : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        id="docs-sidebar"
        className={`${styles.sidebar} ${open ? styles.sidebarOpen : ''}`}
        aria-label="Documentation"
      >
        <div className={styles.inner}>
          {navigation.map((section) => (
            <nav
              key={section.label}
              className={styles.group}
              aria-label={section.label}
            >
              <p className={styles.groupLabel}>{section.label}</p>
              <ul className={styles.list}>
                {section.items.map((item) => (
                  <li key={item.path}>
                    <NavLink
                      to={item.path}
                      end={item.end ?? false}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `${styles.link} ${isActive ? styles.linkActive : ''}`
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className={styles.foot}>
            <span className={styles.version}>v2.0.0</span>
            <span className={styles.dot} aria-hidden="true" />
            <span>React + Vite</span>
          </div>
        </div>
      </aside>
    </>
  )
}
