import { useLocation } from 'react-router-dom'
import usePageMeta from '../../hooks/usePageMeta'
import PageToc from './PageToc'
import PrevNext from './PrevNext'
import styles from './DocPage.module.css'

export default function DocPage({
  eyebrow,
  title,
  description,
  meta,
  toc = [],
  children,
}) {
  const { pathname } = useLocation()
  usePageMeta({ title, description, path: pathname })

  return (
    <div className={styles.wrap}>
      <article className={styles.article}>
        <header className={styles.header}>
          {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
          <h1 className={styles.title}>{title}</h1>
          {description && <p className={styles.description}>{description}</p>}
          {meta && <div className={styles.meta}>{meta}</div>}
        </header>

        <div className={styles.content}>{children}</div>

        <PrevNext />
      </article>

      {toc.length > 0 && <PageToc items={toc} />}
    </div>
  )
}
