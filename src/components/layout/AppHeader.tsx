import { Link } from 'react-router-dom'
import { Menu, Bell } from 'lucide-react'
import { useUiStore } from '@/store/uiStore'
import { useAuthStore } from '@/store/authStore'
import { ROUTES } from '@/constants/routes'

export default function AppHeader() {
  const { toggleSidebar } = useUiStore()
  const { user } = useAuthStore()

  return (
    <header className="flex h-14 items-center justify-between border-b border-slate-100 bg-white px-4 lg:hidden">
      <button
        onClick={toggleSidebar}
        className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
        aria-label="Open menu"
      >
        <Menu size={20} />
      </button>

      <Link to={ROUTES.DASHBOARD} className="flex items-center gap-2">
        <div className="flex size-7 items-center justify-center rounded-lg bg-indigo-600 text-white text-xs font-bold font-display">
          V
        </div>
        <span className="font-display text-base font-bold text-slate-900">VocabKit</span>
      </Link>

      <div className="flex items-center gap-1">
        <button className="rounded-lg p-2 text-slate-500 hover:bg-slate-100" aria-label="Notifications">
          <Bell size={18} />
        </button>
        {user && (
          <Link to={ROUTES.PROFILE}>
            <img src={user.avatar} alt={user.name} className="size-8 rounded-full bg-indigo-100" />
          </Link>
        )}
      </div>
    </header>
  )
}
