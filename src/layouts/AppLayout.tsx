import { Outlet } from 'react-router-dom'
import { DesktopSidebar, MobileSidebar } from '@/components/layout/Sidebar'
import AppHeader from '@/components/layout/AppHeader'

export default function AppLayout() {
  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      {/* Desktop sidebar */}
      <DesktopSidebar />

      {/* Mobile drawer */}
      <MobileSidebar />

      {/* Main content area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Mobile top bar */}
        <AppHeader />

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
