import { NavLink } from 'react-router-dom'
import { cn } from '../lib/utils.js'
import { ThemeSwitch } from './ThemeSwitch.js'

const navItems = [
  { to: '/', label: 'Overview' },
  { to: '/document', label: 'Document Detail' },
  { to: '/settings', label: 'Settings' }
]

export function TopNav() {
  return (
    <header className="brand-gradient rounded-2xl px-6 py-6 text-white shadow-l">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-sm font-medium opacity-80">InkMeter</p>
          <h1 className="text-2xl font-semibold tracking-tight">Script Intelligence Dashboard</h1>
        </div>
        <ThemeSwitch />
      </div>
      <nav className="mt-6 flex flex-wrap gap-2 text-sm">
        {navItems.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              cn(
                'rounded-full px-4 py-2 transition-colors border border-white/10 bg-white/10 backdrop-blur-sm',
                isActive ? 'bg-white/25 text-white font-medium' : 'text-white/80 hover:bg-white/20'
              )
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}
