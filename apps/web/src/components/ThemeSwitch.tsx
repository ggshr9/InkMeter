import { Moon, Sun } from 'lucide-react'
import React from 'react'

const THEME_KEY = 'theme'
const THEMES: Array<'light' | 'dark'> = ['light', 'dark']

const getNextTheme = (current: 'light' | 'dark') => (current === 'light' ? 'dark' : 'light')

export function ThemeSwitch() {
  const [theme, setTheme] = React.useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'light'
    const stored = window.localStorage.getItem(THEME_KEY) as 'light' | 'dark' | null
    if (stored && THEMES.includes(stored)) return stored
    const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)')?.matches ?? false
    return prefersDark ? 'dark' : 'light'
  })

  React.useEffect(() => {
    if (typeof window === 'undefined') return
    document.documentElement.setAttribute('data-theme', theme)
    window.localStorage.setItem(THEME_KEY, theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((prev) => getNextTheme(prev))
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-bg-elevated px-3 py-1.5 text-sm text-fg-muted shadow-s transition-transform hover:-translate-y-0.5"
      aria-pressed={theme === 'dark'}
    >
      {theme === 'dark' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
      <span className="hidden sm:inline">{theme === 'dark' ? 'Dark' : 'Light'} mode</span>
    </button>
  )
}
