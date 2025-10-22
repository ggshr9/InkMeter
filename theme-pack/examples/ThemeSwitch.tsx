import React from 'react'
export default function ThemeSwitch() {
  const toggle = () => {
    const html = document.documentElement
    const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'
    html.setAttribute('data-theme', next)
    localStorage.setItem('theme', next)
  }
  React.useEffect(() => {
    const saved = localStorage.getItem('theme') || 'light'
    document.documentElement.setAttribute('data-theme', saved)
  }, [])
  return <button onClick={toggle} className="badge" style={{borderColor:'var(--border-subtle)'}}>Toggle theme</button>
}
