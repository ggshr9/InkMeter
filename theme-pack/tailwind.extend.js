/** tailwind.extend.js — merge into your Tailwind config */
export const theme = {
  extend: {
    colors: {
      bg: { DEFAULT: 'var(--bg-default)', elevated: 'var(--bg-elevated)' },
      fg: { primary: 'var(--fg-primary)', muted: 'var(--fg-muted)' },
      brand: 'var(--brand)',
      border: { subtle: 'var(--border-subtle)' },
    },
    borderRadius: {
      md: 'var(--radius-md)',
      lg: 'var(--radius-lg)',
      xl: 'var(--radius-xl)',
    },
    boxShadow: {
      s: 'var(--shadow-s)',
      m: 'var(--shadow-m)',
      l: 'var(--shadow-l)',
    }
  }
}
