import { NavLink, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, Compass, BookOpen, Plus,
  User, Flame, X, LogOut,
} from 'lucide-react'
import { ROUTES } from '@/constants/routes'
import { useAuthStore } from '@/store/authStore'
import { useUiStore } from '@/store/uiStore'
import { cn } from '@/utils/cn'

const NAV_ITEMS = [
  { label: 'Dashboard', href: ROUTES.DASHBOARD,  icon: LayoutDashboard },
  { label: 'Discover',  href: ROUTES.DISCOVER,   icon: Compass },
  { label: 'My Decks',  href: ROUTES.MY_DECKS,   icon: BookOpen },
  { label: 'Profile',   href: ROUTES.PROFILE,    icon: User },
]

function NavItem({ label, href, icon: Icon }: typeof NAV_ITEMS[number]) {
  return (
    <NavLink
      to={href}
      className={({ isActive }) =>
        cn(
          'group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-150',
          isActive
            ? 'bg-indigo-50 text-indigo-700'
            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
        )
      }
    >
      {({ isActive }) => (
        <>
          <span className={cn(
            'flex size-8 shrink-0 items-center justify-center rounded-lg transition-colors',
            isActive ? 'bg-indigo-100 text-indigo-600' : 'text-slate-400 group-hover:text-slate-600',
          )}>
            <Icon size={17} />
          </span>
          {label}
        </>
      )}
    </NavLink>
  )
}

function SidebarContent({ onClose }: { onClose?: () => void }) {
  const { user, signOut } = useAuthStore()

  return (
    <div className="flex h-full flex-col">
      {/* Logo + close */}
      <div className="flex h-16 items-center justify-between px-4">
        <Link to={ROUTES.DASHBOARD} className="flex items-center gap-2">
          <div className="flex size-8 items-center justify-center rounded-xl bg-indigo-600 text-white text-sm font-bold font-display">
            V
          </div>
          <span className="font-display text-lg font-bold text-slate-900">VocabKit</span>
        </Link>
        {onClose && (
          <button onClick={onClose} aria-label="Close navigation" className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 lg:hidden">
            <X size={18} aria-hidden />
          </button>
        )}
      </div>

      {/* Create deck CTA */}
      <div className="px-3 pb-2">
        <Link
          to={ROUTES.CREATE_DECK}
          className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 transition-colors"
        >
          <Plus size={16} />
          New Deck
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 py-2">
        {NAV_ITEMS.map((item) => (
          <NavItem key={item.href} {...item} />
        ))}
      </nav>

      {/* User footer */}
      {user && (
        <div className="border-t border-slate-100 p-3">
          {/* Streak badge */}
          <div className="mb-2 flex items-center gap-2 rounded-xl bg-orange-50 px-3 py-2">
            <Flame size={16} className="text-orange-500" />
            <span className="text-sm font-semibold text-orange-700">
              {user.streak} day streak
            </span>
          </div>

          {/* User row */}
          <div className="flex items-center gap-2">
            <img
              src={user.avatar}
              alt={user.name}
              className="size-8 rounded-full bg-indigo-100"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-slate-800">{user.name}</p>
              <p className="truncate text-xs text-slate-400">{user.points.toLocaleString()} XP</p>
            </div>
            <button
              onClick={signOut}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
              aria-label="Sign out"
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

// Desktop sidebar (always visible on lg+)
export function DesktopSidebar() {
  return (
    <aside className="hidden lg:flex lg:w-64 lg:shrink-0 lg:flex-col border-r border-slate-100 bg-white">
      <SidebarContent />
    </aside>
  )
}

// Mobile sidebar (drawer)
export function MobileSidebar() {
  const { sidebarOpen, closeSidebar } = useUiStore()

  return (
    <AnimatePresence>
      {sidebarOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm lg:hidden"
            onClick={closeSidebar}
          />
          {/* Drawer */}
          <motion.aside
            key="drawer"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', stiffness: 400, damping: 40 }}
            className="fixed inset-y-0 left-0 z-50 w-72 bg-white shadow-xl lg:hidden"
          >
            <SidebarContent onClose={closeSidebar} />
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
