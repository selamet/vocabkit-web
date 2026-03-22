import { Link } from 'react-router-dom'
import { ROUTES } from '@/constants/routes'

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 text-center">
      <p className="text-8xl font-bold text-indigo-200">404</p>
      <h1 className="text-2xl font-semibold text-slate-800">Page not found</h1>
      <Link
        to={ROUTES.HOME}
        className="mt-2 rounded-full bg-indigo-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-indigo-700 transition-colors"
      >
        Back to home
      </Link>
    </div>
  )
}
