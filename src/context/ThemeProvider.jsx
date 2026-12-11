import { useCallback, useEffect, useState } from 'react'
import { THEME_STORAGE_KEY, ThemeContext } from './theme-context'

function getInitialTheme() {
  if (typeof document !== 'undefined') {
    const attrTheme = document.documentElement.getAttribute('data-theme')
    if (attrTheme === 'light' || attrTheme === 'dark') {
      return attrTheme
    }
  }
  return 'light'
}

export default function ThemeProvider({ children }) {
  // The no-flash inline script in index.html resolves the theme before paint.
  const [theme, setThemeState] = useState(getInitialTheme)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    document.documentElement.style.colorScheme = theme
  }, [theme])

  // Follow the OS preference only while the user has not made a manual choice.
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')

    const handleSystemChange = (event) => {
      try {
        if (!localStorage.getItem(THEME_STORAGE_KEY)) {
          setThemeState(event.matches ? 'dark' : 'light')
        }
      } catch {
        // Storage can be unavailable in restricted environments.
      }
    }

    mediaQuery.addEventListener('change', handleSystemChange)
    return () => mediaQuery.removeEventListener('change', handleSystemChange)
  }, [])

  const setTheme = useCallback((nextTheme) => {
    if (nextTheme !== 'light' && nextTheme !== 'dark') return
    setThemeState(nextTheme)
    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextTheme)
    } catch {
      // Storage can be unavailable in restricted environments.
    }
  }, [])

  const toggleTheme = useCallback(() => {
    setThemeState((previous) => {
      const next = previous === 'light' ? 'dark' : 'light'
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next)
      } catch {
        // Storage can be unavailable in restricted environments.
      }
      return next
    })
  }, [])

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}
