import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Play, Clock } from 'lucide-react'
import type { StudySession, Deck } from '@/types'
import Progress from '@/components/ui/Progress'

interface ContinueStudyingProps {
  sessions: StudySession[]
  decks: Deck[]
}

function formatDuration(seconds: number) {
  const m = Math.floor(seconds / 60)
  return m < 60 ? `${m}m` : `${Math.floor(m / 60)}h ${m % 60}m`
}

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime()
  const h = Math.floor(diff / 3_600_000)
  if (h < 1) return 'just now'
  if (h < 24) return `${h}h ago`
  return `${Math.floor(h / 24)}d ago`
}

export default function ContinueStudying({ sessions, decks }: ContinueStudyingProps) {
  const items = sessions.slice(0, 3).map((s) => ({
    session: s,
    deck: decks.find((d) => d.id === s.deckId),
  })).filter((i) => !!i.deck)

  if (items.length === 0) return null

  return (
    <section className="mb-8">
      <h2 className="mb-4 font-display text-lg font-bold text-slate-900">Continue studying</h2>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(({ session, deck }, i) => (
          <motion.div
            key={session.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: i * 0.07 }}
            className="group relative rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200/60 hover:shadow-md hover:ring-indigo-200 transition-all"
          >
            {/* Deck info */}
            <div className="flex items-start gap-3">
              <div
                className="flex size-10 shrink-0 items-center justify-center rounded-xl text-xl"
                style={{ backgroundColor: deck!.coverColor + '18' }}
              >
                {deck!.emoji}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-slate-800">{deck!.title}</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-xs capitalize text-slate-400">{session.mode}</span>
                  <span className="text-slate-300">·</span>
                  <span className="flex items-center gap-1 text-xs text-slate-400">
                    <Clock size={10} />
                    {timeAgo(session.completedAt)}
                  </span>
                </div>
              </div>
            </div>

            {/* Progress */}
            <div className="mt-3">
              <Progress value={deck!.progress.percentage} size="sm" variant={deck!.progress.percentage >= 80 ? 'success' : 'default'} animated={false} />
              <p className="mt-1 text-xs text-slate-400">
                {deck!.progress.percentage}% complete · {formatDuration(session.duration)} last session
              </p>
            </div>

            {/* Study CTA */}
            <Link
              to={`/study/${deck!.id}/${session.mode}`}
              className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl bg-indigo-50 py-2 text-xs font-semibold text-indigo-600 hover:bg-indigo-100 transition-colors no-underline"
            >
              <Play size={12} fill="currentColor" />
              Resume {session.mode}
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
