import { motion } from 'framer-motion'
import { Trophy } from 'lucide-react'
import type { User } from '@/types'
import Progress from '@/components/ui/Progress'

const LEVEL_ORDER = ['beginner', 'intermediate', 'advanced', 'expert', 'master']
const LEVEL_XP: Record<string, number> = {
  beginner:     500,
  intermediate: 2000,
  advanced:     6000,
  expert:       15000,
  master:       Infinity,
}

function nextLevel(level: string) {
  const idx = LEVEL_ORDER.indexOf(level)
  return LEVEL_ORDER[idx + 1] ?? null
}

interface XpLevelCardProps {
  user: User
}

export default function XpLevelCard({ user }: XpLevelCardProps) {
  const next = nextLevel(user.level)
  const cap  = LEVEL_XP[user.level]

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 p-5 text-white shadow-lg shadow-indigo-900/20"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-indigo-200">Your level</p>
          <p className="mt-1 font-display text-2xl font-extrabold capitalize">{user.level}</p>
        </div>
        <div className="flex size-12 items-center justify-center rounded-2xl bg-white/10">
          <Trophy size={22} className="text-amber-300" />
        </div>
      </div>

      <div className="mt-4">
        <Progress
          value={user.levelProgress}
          variant="xp"
          size="md"
          showLabel
          label={next ? `${user.levelProgress}% to ${next}` : 'Max level reached'}
        />
      </div>

      <p className="mt-2 text-xs text-indigo-200">
        {user.points.toLocaleString()} XP total
        {cap !== Infinity && ` · ${(cap - user.points).toLocaleString()} to go`}
      </p>
    </motion.div>
  )
}
