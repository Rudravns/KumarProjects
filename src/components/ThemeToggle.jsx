import { useEffect, useState } from 'react'

const THEME_STORAGE_KEY = 'kp-theme'

function getStoredTheme() {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY)
    if (saved === 'dark' || saved === 'light') return saved
  } catch {
    // Ignore storage access errors (e.g. private browsing restrictions)
  }
  return null
}

function getSystemTheme() {
  if (typeof window === 'undefined' || !window.matchMedia) return 'dark'
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

function getInitialTheme() {
  if (typeof document !== 'undefined') {
    const attr = document.documentElement.getAttribute('data-theme')
    if (attr === 'dark' || attr === 'light') return attr
  }
  return getStoredTheme() ?? getSystemTheme()
}

function applyTheme(theme, isExplicitOverride) {
  document.documentElement.setAttribute('data-theme', theme)
  const meta = document.querySelector('meta[name="color-scheme"]')
  if (meta) {
    meta.setAttribute('content', isExplicitOverride ? theme : 'dark light')
  }
}

function ThemeToggle() {
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    const stored = getStoredTheme()
    applyTheme(theme, stored !== null)
  }, [theme])

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: light)')

    const handleSystemChange = (event) => {
      if (getStoredTheme() !== null) return
      const next = event.matches ? 'light' : 'dark'
      setTheme(next)
      applyTheme(next, false)
    }

    const handleStorage = (event) => {
      if (event.key !== THEME_STORAGE_KEY) return
      if (event.newValue === 'dark' || event.newValue === 'light') {
        setTheme(event.newValue)
        applyTheme(event.newValue, true)
      } else {
        const next = getSystemTheme()
        setTheme(next)
        applyTheme(next, false)
      }
    }

    window.addEventListener('storage', handleStorage)
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleSystemChange)
    } else if (mediaQuery.addListener) {
      mediaQuery.addListener(handleSystemChange)
    }

    return () => {
      window.removeEventListener('storage', handleStorage)
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener('change', handleSystemChange)
      } else if (mediaQuery.removeListener) {
        mediaQuery.removeListener(handleSystemChange)
      }
    }
  }, [])

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next)
    } catch {
      // Theme still updates for the current page session even if storage is blocked
    }
    setTheme(next)
    applyTheme(next, true)
  }

  const isDark = theme === 'dark'
  const label = isDark ? 'Switch to light mode' : 'Switch to dark mode'

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
    >
      <span className="theme-toggle-icon" aria-hidden="true">
        {isDark ? (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
          </svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79Z" />
          </svg>
        )}
      </span>
      <span className="theme-toggle-label">{isDark ? 'Light' : 'Dark'}</span>
    </button>
  )
}

export default ThemeToggle
