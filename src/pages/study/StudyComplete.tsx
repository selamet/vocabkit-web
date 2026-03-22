import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { RotateCcw, Home } from 'lucide-react'
import type { StudySession } from '@/types'
import { ROUTES } from '@/constants/routes'
import Progress from '@/components/ui/Progress'

interface StudyCompleteProps {
  session: StudySession
  deckId: string
}

export default function StudyComplete({ session, deckId }: StudyCompleteProps) {
  const total    = session.correctCount + session.wrongCount + session.skippedCount
  const accuracy = total > 0 ? Math.round((session.correctCount / total) * 100) : 0
  const mins     = Math.floor(session.duration / 60)
  const secs     = session.duration % 60

  const grade =
    accuracy >= 90 ? { label: 'Outstanding!', emoji: '🏆', color: 'text-amber-500' } :
    accuracy >= 70 ? { label: 'Great work!',   emoji: '🎉', color: 'text-indigo-600' } :
    accuracy >= 50 ? { label: 'Keep going!',   emoji: '💪', color: 'text-sky-600' }   :
                     { label: 'Keep practicing', emoji: '📚', color: 'text-slate-600' }

  return (
    <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-md flex-col items-center justify-center px-4 py-10 text-center">
      {/* Icon */}
      <motion.div
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 18 }}
        className="mb-4 text-6xl"
      >
        {grade.emoji}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h1 className={`font-display text-3xl font-extrabold ${grade.color}`}>{grade.label}</h1>
        <p className="mt-1 text-slate-500">You finished {session.deckTitle}</p>
      </motion.div>

      {/* XP burst */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.35, type: 'spring', stiffness: 300 }}
        className="mt-6 flex items-center gap-2 rounded-2xl bg-amber-50 px-6 py-3 ring-1 ring-amber-200"
      >
        <span className="text-2xl">⚡</span>
        <div>
          <p className="font-display text-2xl font-extrabold text-amber-600">+{session.xpEarned} XP</p>
          <p className="text-xs text-amber-500">earned this session</p>
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
        className="mt-6 w-full rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200/60"
      >
        <div className="mb-3 flex items-center justify-between text-sm">
          <span className="font-semibold text-slate-700">Accuracy</span>
          <span className="font-bold text-indigo-600">{accuracy}%</span>
        </div>
        <Progress value={accuracy} size="md" variant={accuracy >= 70 ? 'success' : 'warning'} animated />

        <div className="mt-4 grid grid-cols-3 gap-2 text-center">
          {[
            { value: session.correctCount, label: 'Correct',  color: 'text-emerald-600' },
            { value: session.wrongCount,   label: 'Wrong',    color: 'text-rose-500' },
            { value: `${mins}:${String(secs).padStart(2, '0')}`, label: 'Time', color: 'text-slate-600' },
          ].map(({ value, label, color }) => (
            <div key={label} className="rounded-xl bg-slate-50 py-3">
              <p className={`font-display text-xl font-bold ${color}`}>{value}</p>
              <p className="text-xs text-slate-400">{label}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Actions */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.55 }}
        className="mt-6 flex w-full flex-col gap-3"
      >
        <Link
          to={`/study/${deckId}/flashcards`}
          className="flex items-center justify-center gap-2 rounded-full bg-indigo-600 py-3 text-sm font-semibold text-white hover:bg-indigo-700 transition-colors no-underline"
        >
          <RotateCcw size={15} /> Study again
        </Link>
        <Link
          to={ROUTES.DECK_DETAIL.replace(':id', deckId)}
          className="flex items-center justify-center gap-2 rounded-full border border-slate-200 py-3 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors no-underline"
        >
          <Home size={15} /> Back to deck
        </Link>
      </motion.div>
    </div>
  )
}
