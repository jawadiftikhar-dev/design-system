import { Link } from 'react-router-dom'
import Kbd from '../components/Kbd/Kbd'
import usePageMeta from '../hooks/usePageMeta'
import styles from './NotFound.module.css'

export default function NotFound() {
  usePageMeta({
    title: 'Page not found',
    description: 'The requested page does not exist in this design system.',
    path: '/404',
  })

  return (
    <div className={styles.wrap}>
      <p className={styles.code} aria-hidden="true">
        404
      </p>
      <p className={styles.eyebrow}>Off the grid</p>
      <h1 className={styles.title}>This page isn&apos;t in the system.</h1>
      <p className={styles.desc}>
        The URL doesn&apos;t match any documented route. Check the address, or
        jump back to something that exists.
      </p>
      <div className={styles.actions}>
        <Link to="/" className={styles.primary}>
          Back to overview
        </Link>
        <Link to="/components" className={styles.secondary}>
          Browse components
        </Link>
      </div>
      <p className={styles.hint}>
        Or press <Kbd>Ctrl</Kbd> <Kbd>K</Kbd> to search.
      </p>
    </div>
  )
}
