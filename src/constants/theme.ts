/**
 * Design tokens — mirrors CSS custom properties defined in index.css.
 * Use these in Framer Motion variants, inline styles, or JS logic.
 * For Tailwind classes, use the utility classes directly.
 */
export const colors = {
  primary: {
    50: '#eef2ff',
    100: '#e0e7ff',
    200: '#c7d2fe',
    400: '#818cf8',
    500: '#6366f1',
    600: '#4f46e5',
    700: '#4338ca',
    900: '#312e81',
  },
  violet: {
    400: '#a78bfa',
    500: '#8b5cf6',
    600: '#7c3aed',
  },
  amber: {
    400: '#fbbf24',
    500: '#f59e0b',
    600: '#d97706',
  },
  emerald: {
    400: '#34d399',
    500: '#10b981',
    600: '#059669',
  },
  rose: {
    400: '#fb7185',
    500: '#f43f5e',
    600: '#e11d48',
  },
  slate: {
    50: '#f8fafc',
    100: '#f1f5f9',
    200: '#e2e8f0',
    300: '#cbd5e1',
    400: '#94a3b8',
    500: '#64748b',
    600: '#475569',
    700: '#334155',
    800: '#1e293b',
    900: '#0f172a',
  },
} as const

export const radius = {
  sm: '0.375rem',   // rounded-md
  md: '0.75rem',    // rounded-xl
  lg: '1rem',       // rounded-2xl
  xl: '1.5rem',     // rounded-3xl
  full: '9999px',   // rounded-full
} as const

export const shadows = {
  card: '0 1px 3px 0 rgb(0 0 0 / 0.06), 0 1px 2px -1px rgb(0 0 0 / 0.06)',
  cardHover: '0 10px 25px -5px rgb(79 70 229 / 0.12), 0 4px 6px -2px rgb(79 70 229 / 0.05)',
  modal: '0 25px 50px -12px rgb(0 0 0 / 0.25)',
  glow: '0 0 20px rgb(99 102 241 / 0.35)',
} as const

export const transitions = {
  fast: '150ms ease',
  base: '200ms ease',
  slow: '350ms ease',
  spring: { type: 'spring', stiffness: 400, damping: 30 },
  springSmooth: { type: 'spring', stiffness: 250, damping: 25 },
} as const
