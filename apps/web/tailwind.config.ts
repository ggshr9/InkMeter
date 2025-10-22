import type { Config } from 'tailwindcss'

const config = {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'bg-default': 'var(--bg-default)',
        'bg-elevated': 'var(--bg-elevated)',
        'fg-primary': 'var(--fg-primary)',
        'fg-muted': 'var(--fg-muted)',
        brand: 'var(--brand)',
        'border-subtle': 'var(--border-subtle)'
      },
      borderRadius: {
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        xl: 'var(--radius-xl)'
      },
      fontFamily: {
        sans: 'var(--font-sans)'
      },
      boxShadow: {
        s: 'var(--shadow-s)',
        m: 'var(--shadow-m)',
        l: 'var(--shadow-l)'
      }
    }
  },
  plugins: []
} satisfies Config

export default config
