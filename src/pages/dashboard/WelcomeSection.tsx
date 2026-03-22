import { motion } from 'framer-motion'
import { Flame, Zap, TrendingUp, BookOpen } from 'lucide-react'
import type { User } from '@/types'

interface WelcomeSectionProps {
  user: User
}

function getGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 18) return 'Good afternoon'
  return 'Good evening'
}

const LEVEL_COLORS: Record<string, string> = {
  beginner:     'text-emerald-600 bg-emerald-50',
  intermediate: 'text-indigo-600 bg-indigo-50',
  advanced:     'text-violet-600 bg-violet-50',
  expert:       'text-amber-600 bg-amber-50',
  master:       'text-rose-600 bg-rose-50',
}

export default function WelcomeSection({ user }: WelcomeSectionProps) {
  const levelStyle = LEVEL_COLORS[user.level] ?? 'text-slate-600 bg-slate-50'

  return (
    <div className="mb-8">
      {/* Greeting */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="flex items-center gap-4">
          <img
            src={user.avatar}
            alt={user.name}
            className="size-14 rounded-2xl bg-indigo-100 ring-2 ring-indigo-100"
          />
          <div>
            <p className="text-sm text-slate-500">{getGreeting()},</p>
            <h1 className="font-display text-2xl font-bold text-slate-900">{user.name} 👋</h1>
            <span className={`mt-0.5 inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${levelStyle}`}>
              {user.level}
            </span>
          </div>
        </div>

        {/* Streak pill */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="flex items-center gap-2 self-start rounded-2xl border border-orange-200 bg-gradient-to-r from-orange-50 to-amber-50 px-4 py-2.5 sm:self-auto"
        >
          <Flame size={20} className="text-orange-500" />
          <div>
            <p className="text-lg font-extrabold leading-none text-orange-600">{user.streak}</p>
            <p className="text-xs text-orange-400">day streak</p>
          </div>
        </motion.div>
      </motion.div>

      {/* Stats row */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="mt-5 grid grid-cols-3 gap-3"
      >
        {[
          { icon: Zap,       value: user.points.toLocaleString(), label: 'Total XP',     color: 'text-amber-500',   bg: 'bg-amber-50' },
          { icon: BookOpen,  value: user.cardsLearned,            label: 'Cards learned', color: 'text-indigo-500',  bg: 'bg-indigo-50' },
          { icon: TrendingUp,value: user.deckCount,               label: 'Decks',         color: 'text-emerald-500', bg: 'bg-emerald-50' },
        ].map(({ icon: Icon, value, label, color, bg }) => (
          <div key={label} className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-sm">
            <div className={`flex size-9 shrink-0 items-center justify-center rounded-xl ${bg}`}>
              <Icon size={17} className={color} />
            </div>
            <div>
              <p className="font-display text-lg font-bold leading-none text-slate-900">{value}</p>
              <p className="mt-0.5 text-xs text-slate-400">{label}</p>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  )
}
