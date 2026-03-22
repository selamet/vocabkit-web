import { motion } from 'framer-motion'
import { usePageTitle } from '@/hooks/usePageTitle'
import { Flame, Zap, BookOpen, Calendar, Trophy } from 'lucide-react'
import { useAuthStore } from '@/store/authStore'
import { achievementService } from '@/services/achievementService'
import { studyService } from '@/services/studyService'
import { useAsync } from '@/hooks/useAsync'
import type { Achievement } from '@/types'
import Progress from '@/components/ui/Progress'
import { SkeletonCard } from '@/components/ui/LoadingState'
import { cn } from '@/utils/cn'

const LEVEL_ORDER = ['beginner', 'intermediate', 'advanced', 'expert', 'master']
const TIER_RING: Record<string, string> = {
  bronze:   'ring-orange-300 bg-orange-50',
  silver:   'ring-slate-300  bg-slate-50',
  gold:     'ring-amber-400  bg-amber-50',
  platinum: 'ring-violet-400 bg-violet-50',
}
const TIER_LABEL: Record<string, string> = {
  bronze: 'text-orange-600', silver: 'text-slate-500',
  gold:   'text-amber-600',  platinum: 'text-violet-600',
}

function nextLevel(level: string) {
  const idx = LEVEL_ORDER.indexOf(level)
  return LEVEL_ORDER[idx + 1] ?? null
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
}

function modeLabel(mode: string) {
  const map: Record<string, string> = { flashcards: '🔄', quiz: '✅', match: '🔀', write: '✏️' }
  return map[mode] ?? '📚'
}

export default function ProfilePage() {
  const { user } = useAuthStore()
  const { data: achievements, loading: achLoading }  = useAsync(() => achievementService.getAll())
  const { data: sessions,     loading: sessLoading }  = useAsync(() => studyService.getSessions())

  usePageTitle(user ? `${user.name}'s Profile` : 'Profile')

  if (!user) return null

  const unlocked = (achievements ?? []).filter((a) => !!a.unlockedAt)
  const locked   = (achievements ?? []).filter((a) => !a.unlockedAt)
  const next     = nextLevel(user.level)

  const totalCards = (sessions ?? []).reduce((s, sess) => s + sess.correctCount + sess.wrongCount, 0)
  const totalXp    = (sessions ?? []).reduce((s, sess) => s + sess.xpEarned, 0)

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* Profile hero */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-600 p-6 text-white shadow-lg shadow-indigo-900/20 sm:p-8"
      >
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <img
            src={user.avatar}
            alt={user.name}
            className="size-20 rounded-2xl bg-white/20 ring-4 ring-white/30"
          />
          <div className="flex-1">
            <h1 className="font-display text-2xl font-extrabold">{user.name}</h1>
            {user.bio && <p className="mt-1 text-sm text-indigo-200">{user.bio}</p>}
            <p className="mt-1 text-xs text-indigo-300">Member since {formatDate(user.joinedAt)}</p>

            <div className="mt-4">
              <div className="mb-1 flex items-center justify-between text-xs">
                <span className="font-semibold capitalize text-indigo-200">{user.level}</span>
                {next && <span className="text-indigo-300">{user.levelProgress}% → {next}</span>}
              </div>
              <Progress value={user.levelProgress} variant="xp" size="sm" />
            </div>
          </div>
        </div>

        {/* Stat pills */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { icon: Flame,    value: `${user.streak}d`, label: 'Streak',  bg: 'bg-white/10' },
            { icon: Zap,      value: user.points.toLocaleString(), label: 'XP', bg: 'bg-white/10' },
            { icon: BookOpen, value: user.cardsLearned, label: 'Learned', bg: 'bg-white/10' },
            { icon: Trophy,   value: unlocked.length,   label: 'Badges',  bg: 'bg-white/10' },
          ].map(({ icon: Icon, value, label, bg }) => (
            <div key={label} className={`flex items-center gap-2.5 rounded-2xl ${bg} px-3 py-2.5`}>
              <Icon size={16} className="text-indigo-200 shrink-0" />
              <div>
                <p className="font-display text-lg font-bold leading-none">{value}</p>
                <p className="text-xs text-indigo-300">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Study stats */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.08 }}
        className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200/60"
      >
        <h2 className="mb-4 font-display text-base font-bold text-slate-900">Study stats</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { value: sessions?.length ?? 0,            label: 'Sessions',   color: 'text-indigo-600' },
            { value: totalCards,                        label: 'Cards seen', color: 'text-violet-600' },
            { value: totalXp.toLocaleString(),          label: 'XP earned',  color: 'text-amber-600' },
            { value: user.deckCount,                    label: 'Decks',      color: 'text-emerald-600' },
          ].map(({ value, label, color }) => (
            <div key={label} className="rounded-2xl bg-slate-50 p-4 text-center">
              <p className={`font-display text-2xl font-extrabold ${color}`}>{value}</p>
              <p className="mt-0.5 text-xs text-slate-400">{label}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Recent activity */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.12 }}
        className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200/60"
      >
        <h2 className="mb-4 font-display text-base font-bold text-slate-900">Recent sessions</h2>
        {sessLoading ? (
          <SkeletonCard />
        ) : (sessions ?? []).length === 0 ? (
          <p className="text-sm text-slate-400">No sessions yet.</p>
        ) : (
          <div className="space-y-2">
            {(sessions ?? []).slice(0, 5).map((s) => {
              const total = s.correctCount + s.wrongCount
              const acc   = total > 0 ? Math.round((s.correctCount / total) * 100) : 0
              const mins  = Math.floor(s.duration / 60)
              return (
                <div key={s.id} className="flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-3">
                  <span className="text-xl">{modeLabel(s.mode)}</span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-slate-800">{s.deckTitle}</p>
                    <p className="text-xs text-slate-400 capitalize">{s.mode} · {mins}m · {acc}% accuracy</p>
                  </div>
                  <div className="flex items-center gap-1 text-sm font-semibold text-amber-600">
                    <Zap size={13} />+{s.xpEarned}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </motion.div>

      {/* Achievements */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.16 }}
        className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200/60"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-base font-bold text-slate-900">
            Achievements
            <span className="ml-2 text-sm font-normal text-slate-400">
              {unlocked.length} / {(achievements ?? []).length} unlocked
            </span>
          </h2>
          <div className="flex items-center gap-1.5">
            <Calendar size={13} className="text-slate-400" />
            <span className="text-xs text-slate-400">
              {user.streak} day streak
            </span>
          </div>
        </div>

        {achLoading ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-20 animate-pulse rounded-2xl bg-slate-100" />
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {/* Unlocked */}
            {unlocked.length > 0 && (
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">Earned</p>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {unlocked.map((a) => (
                    <AchievementTile key={a.id} achievement={a} />
                  ))}
                </div>
              </div>
            )}

            {/* Locked */}
            {locked.length > 0 && (
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">Locked</p>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {locked.map((a) => (
                    <AchievementTile key={a.id} achievement={a} locked />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </motion.div>
    </div>
  )
}

function AchievementTile({ achievement: a, locked }: { achievement: Achievement; locked?: boolean }) {
  return (
    <motion.div
      whileHover={!locked ? { scale: 1.02 } : {}}
      className={cn(
        'flex items-center gap-3 rounded-2xl p-3 ring-1 transition-all',
        locked
          ? 'bg-slate-50 ring-slate-200 opacity-50 grayscale'
          : `${TIER_RING[a.tier]} ring-1`,
      )}
    >
      <span className="text-2xl">{locked ? '🔒' : a.icon}</span>
      <div className="min-w-0">
        <p className="truncate text-xs font-semibold text-slate-800">{a.title}</p>
        <p className={cn('text-xs font-medium capitalize', locked ? 'text-slate-400' : TIER_LABEL[a.tier])}>
          {a.tier} · {a.xpReward} XP
        </p>
      </div>
    </motion.div>
  )
}
