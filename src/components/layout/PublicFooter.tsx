import { Link } from 'react-router-dom'
import { ROUTES } from '@/constants/routes'

const FOOTER_LINKS = [
  { label: 'Pricing',  href: ROUTES.PRICING },
  { label: 'Discover', href: ROUTES.DISCOVER },
  { label: 'Sign in',  href: ROUTES.SIGN_IN },
]

export default function PublicFooter() {
  return (
    <footer className="border-t border-slate-100 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <div className="flex items-center gap-2">
          <div className="flex size-7 items-center justify-center rounded-lg bg-indigo-600 text-white text-xs font-bold font-display">
            V
          </div>
          <span className="font-display text-sm font-bold text-slate-800">VocabKit</span>
        </div>

        <nav className="flex items-center gap-6">
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="text-sm text-slate-500 hover:text-slate-800 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <p className="text-xs text-slate-400">© 2026 VocabKit. All rights reserved.</p>
      </div>
    </footer>
  )
}
