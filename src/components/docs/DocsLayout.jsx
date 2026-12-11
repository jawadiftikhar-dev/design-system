import { Suspense, useEffect, useRef, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import DocsSidebar from './DocsSidebar'
import SearchPalette from './SearchPalette'
import SiteFooter from './SiteFooter'
import SiteHeader from './SiteHeader'
import styles from './DocsLayout.module.css'

export default function DocsLayout() {
  const [searchOpen, setSearchOpen] = useState(false)
  // The drawer is tied to the route it was opened on: navigating closes it
  // without an effect or an extra render.
  const [menu, setMenu] = useState({ open: false, path: '/' })
  const location = useLocation()
  const mainRef = useRef(null)
  const firstRender = useRef(true)

  const menuOpen = menu.open && menu.path === location.pathname

  const setMenuOpen = (open) =>
    setMenu({ open, path: location.pathname })

  // On navigation: scroll to the top and move focus to the main landmark.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    window.scrollTo(0, 0)
    mainRef.current?.focus({ preventScroll: true })
  }, [location.pathname])

  // Global search shortcut.
  useEffect(() => {
    const handleKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setSearchOpen((open) => !open)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  // Escape closes the mobile drawer.
  useEffect(() => {
    if (!menuOpen) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenu((previous) => ({ ...previous, open: false }))
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  return (
    <div className={styles.shell}>
      <a className="u-skip-link" href="#main">
        Skip to content
      </a>

      <SiteHeader
        onOpenSearch={() => setSearchOpen(true)}
        onToggleMenu={() => setMenuOpen(!menuOpen)}
        menuOpen={menuOpen}
      />

      <div className={styles.body}>
        <DocsSidebar open={menuOpen} onClose={() => setMenuOpen(false)} />
        <main id="main" ref={mainRef} tabIndex={-1} className={styles.main}>
          <Suspense
            fallback={
              <div className={styles.fallback} role="status">
                Loading page…
              </div>
            }
          >
            <Outlet />
          </Suspense>
        </main>
      </div>

      <SiteFooter />

      {searchOpen && <SearchPalette onClose={() => setSearchOpen(false)} />}
    </div>
  )
}
