import useScrollSpy from '../../hooks/useScrollSpy'
import styles from './PageToc.module.css'

export default function PageToc({ items }) {
  const activeId = useScrollSpy(items.map((item) => item.id))

  return (
    <aside className={styles.toc} aria-label="On this page">
      <p className={styles.label}>On this page</p>
      <ul className={styles.list}>
        {items.map((item) => {
          const active = item.id === activeId
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`${styles.link} ${active ? styles.linkActive : ''}`}
                aria-current={active ? 'location' : undefined}
              >
                {item.label}
              </a>
            </li>
          )
        })}
      </ul>
    </aside>
  )
}
