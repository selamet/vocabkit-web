import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useAuthStore } from '@/store/authStore'
import { usePageTitle } from '@/hooks/usePageTitle'
import { deckService } from '@/services/deckService'
import { studyService } from '@/services/studyService'
import { achievementService } from '@/services/achievementService'
import { useAsync } from '@/hooks/useAsync'
import { ROUTES } from '@/constants/routes'
import { SkeletonCard } from '@/components/ui/LoadingState'
import EmptyState from '@/components/ui/EmptyState'
import DeckCard from '@/components/common/DeckCard'
import WelcomeSection from './dashboard/WelcomeSection'
import ContinueStudying from './dashboard/ContinueStudying'
import XpLevelCard from './dashboard/XpLevelCard'
import RecentAchievements from './dashboard/RecentAchievements'
import { BookOpen } from 'lucide-react'

export default function DashboardPage() {
  const { user } = useAuthStore()

  const { data: myDecks,      loading: decksLoading }    = useAsync(() => deckService.getMyDecks())
  const { data: allDecks,     loading: allDecksLoading }  = useAsync(() => deckService.getAll())
  const { data: sessions,     loading: sessionsLoading }  = useAsync(() => studyService.getRecentSessions(3))
  const { data: achievements, loading: achievementsLoading } = useAsync(() => achievementService.getAll())

  const loading = decksLoading || allDecksLoading || sessionsLoading || achievementsLoading

  usePageTitle('Dashboard')

  if (!user) return null

  const recommended = (allDecks ?? [])
    .filter((d) => d.visibility === 'public' && !d.isOwned)
    .sort((a, b) => b.studyCount - a.studyCount)
    .slice(0, 4)

  return (
    <div>
      {/* Welcome + stats */}
      <WelcomeSection user={user} />

      {/* Main grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left — wide content */}
        <div className="space-y-8 lg:col-span-2">
          {/* Continue studying */}
          {!sessionsLoading && sessions && (allDecks ?? []).length > 0 && (
            <ContinueStudying sessions={sessions} decks={allDecks ?? []} />
          )}

          {/* My decks */}
          <section>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-slate-900">My Decks</h2>
              <Link
                to={ROUTES.MY_DECKS}
                className="flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-700 no-underline"
              >
                View all <ArrowRight size={14} />
              </Link>
            </div>

            {decksLoading ? (
              <div className="grid gap-4 sm:grid-cols-2">
                <SkeletonCard /><SkeletonCard />
              </div>
            ) : (myDecks ?? []).length === 0 ? (
              <EmptyState
                icon={<BookOpen size={24} />}
                title="No decks yet"
                description="Create your first deck and start learning"
                action={{ label: 'Create deck', onClick: () => {} }}
              />
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                {(myDecks ?? []).slice(0, 4).map((deck) => (
                  <DeckCard key={deck.id} deck={deck} />
                ))}
              </div>
            )}
          </section>

          {/* Recommended */}
          <section>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-slate-900">Recommended for you</h2>
              <Link
                to={ROUTES.DISCOVER}
                className="flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-700 no-underline"
              >
                Explore <ArrowRight size={14} />
              </Link>
            </div>

            {allDecksLoading ? (
              <div className="grid gap-4 sm:grid-cols-2">
                <SkeletonCard /><SkeletonCard />
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                {recommended.map((deck) => (
                  <DeckCard key={deck.id} deck={deck} />
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Right — sidebar widgets */}
        <div className="space-y-4">
          {/* XP level card */}
          <XpLevelCard user={user} />

          {/* Recent achievements */}
          {!achievementsLoading && achievements && (
            <RecentAchievements achievements={achievements} />
          )}

          {/* Quick study CTA */}
          {!loading && (myDecks ?? []).length > 0 && (
            <div className="rounded-2xl border border-dashed border-indigo-200 bg-indigo-50/60 p-5 text-center">
              <p className="text-2xl">⚡</p>
              <p className="mt-2 font-display text-sm font-bold text-indigo-800">
                Ready for a quick session?
              </p>
              <p className="mt-1 text-xs text-indigo-500">
                Pick up where you left off
              </p>
              <Link
                to={ROUTES.MY_DECKS}
                className="mt-3 block rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 transition-colors no-underline"
              >
                Study now
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
