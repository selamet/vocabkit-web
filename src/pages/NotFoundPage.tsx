import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, BookOpen } from 'lucide-react'
import { ROUTES } from '@/constants/routes'
import { usePageTitle } from '@/hooks/usePageTitle'

export default function NotFoundPage() {
  usePageTitle('Page not found')

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          animate={{ rotate: [0, -8, 8, -4, 4, 0] }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="mx-auto mb-6 flex size-24 items-center justify-center rounded-3xl bg-indigo-50 text-indigo-400"
        >
          <BookOpen size={40} />
        </motion.div>

        <p className="font-display text-8xl font-extrabold text-indigo-100 select-none">404</p>
        <h1 className="-mt-4 font-display text-2xl font-bold text-slate-800">
          This page doesn't exist
        </h1>
        <p className="mt-2 max-w-sm text-slate-500">
          The deck you're looking for may have been moved, deleted, or never existed.
        </p>

        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Link
            to={ROUTES.HOME}
            className="flex items-center gap-2 rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 transition-colors no-underline"
          >
            <ArrowLeft size={15} /> Go home
          </Link>
          <Link
            to={ROUTES.DISCOVER}
            className="flex items-center gap-2 rounded-full border border-slate-200 px-6 py-3 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors no-underline"
          >
            Browse decks
          </Link>
        </div>
      </motion.div>
    </div>
  )
}
