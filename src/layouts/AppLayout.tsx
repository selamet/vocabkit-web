import { Outlet } from 'react-router-dom'

export default function AppLayout() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header and sidebar will be added in STEP 6 */}
      <main className="p-6">
        <Outlet />
      </main>
    </div>
  )
}
