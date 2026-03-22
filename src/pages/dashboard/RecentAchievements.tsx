import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import type { Achievement } from '@/types'
import { ROUTES } from '@/constants/routes'
import { cn } from '@/utils/cn'

interface RecentAchievementsProps {
  achievements: Achievement[]
}

const TIER_STYLES: Record<string, string> = {
  bronze:   'bg-orange-50  ring-orange-200',
  silver:   'bg-slate-50   ring-slate-200',
  gold:     'bg-amber-50   ring-amber-200',
  platinum: 'bg-violet-50  ring-violet-200',
}

export default function RecentAchievements({ achievements }: RecentAchievementsProps) {
  const unlocked = achievements.filter((a) => !!a.unlockedAt).slice(0, 4)
  if (unlocked.length === 0) return null

  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200/60">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-display text-sm font-bold text-slate-900">Recent Achievements</h3>
        <Link to={ROUTES.PROFILE} className="text-xs font-medium text-indigo-600 hover:text-indigo-700">
          View all
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {unlocked.map((a, i) => (
          <motion.div
            key={a.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: i * 0.06 }}
            className={cn(
              'flex items-center gap-2.5 rounded-xl p-3 ring-1',
              TIER_STYLES[a.tier],
            )}
          >
            <span className="text-2xl">{a.icon}</span>
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-slate-800">{a.title}</p>
              <p className="truncate text-xs capitalize text-slate-400">{a.tier}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
