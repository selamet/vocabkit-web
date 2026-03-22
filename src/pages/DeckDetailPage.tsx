import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowLeft, Edit2, Star, Users, BookOpen,
  Globe, Lock, Tag, RotateCcw, ChevronDown, ChevronUp,
} from 'lucide-react'
import { useState } from 'react'
import { deckService } from '@/services/deckService'
import { cardService } from '@/services/cardService'
import { useAsync } from '@/hooks/useAsync'
import { ROUTES } from '@/constants/routes'
import { useAuthStore } from '@/store/authStore'
import Progress from '@/components/ui/Progress'
import Badge from '@/components/ui/Badge'
import StudyModeButton from '@/components/common/StudyModeButton'
import LoadingState, { SkeletonCard } from '@/components/ui/LoadingState'
import EmptyState from '@/components/ui/EmptyState'
import { cn } from '@/utils/cn'

const MASTERY_LABEL = ['New', 'Seen', 'Learning', 'Familiar', 'Confident', 'Mastered']
const MASTERY_COLOR = [
  'bg-slate-200 text-slate-500',
  'bg-rose-100 text-rose-600',
  'bg-amber-100 text-amber-600',
  'bg-yellow-100 text-yellow-700',
  'bg-sky-100 text-sky-600',
  'bg-emerald-100 text-emerald-700',
]

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
}

export default function DeckDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { user } = useAuthStore()
  const [cardsExpanded, setCardsExpanded] = useState(false)

  const { data: deck,  loading: deckLoading }  = useAsync(() => deckService.getById(id!), [id])
  const { data: cards, loading: cardsLoading } = useAsync(() => cardService.getByDeckId(id!), [id])

  const isOwner = deck?.authorId === user?.id
  const visibleCards = cardsExpanded ? cards ?? [] : (cards ?? []).slice(0, 6)

  if (deckLoading) {
    return (
      <div className="space-y-4">
        <SkeletonCard /><SkeletonCard />
      </div>
    )
  }

  if (!deck) {
    return (
      <EmptyState
        icon={<BookOpen size={24} />}
        title="Deck not found"
        description="This deck may have been removed or made private."
        action={{ label: 'Back to discover', onClick: () => {} }}
      />
    )
  }

  return (
    <div className="mx-auto max-w-3xl">
      {/* Back */}
      <Link
        to={-1 as unknown as string}
        className="mb-5 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-800 transition-colors no-underline"
      >
        <ArrowLeft size={15} /> Back
      </Link>

      {/* Hero card */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200/60 sm:p-8"
      >
        {/* Cover + title row */}
        <div className="flex items-start gap-5">
          <div
            className="flex size-20 shrink-0 items-center justify-center rounded-2xl text-4xl"
            style={{ backgroundColor: deck.coverColor + '20' }}
          >
            {deck.emoji}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-3">
              <h1 className="font-display text-xl font-bold text-slate-900 sm:text-2xl">
                {deck.title}
              </h1>
              {isOwner && (
                <Link
                  to={ROUTES.EDIT_DECK.replace(':id', deck.id)}
                  className="shrink-0 rounded-xl border border-slate-200 p-2 text-slate-400 hover:border-indigo-300 hover:text-indigo-600 transition-colors no-underline"
                >
                  <Edit2 size={15} />
                </Link>
              )}
            </div>

            {/* Author */}
            <div className="mt-2 flex items-center gap-2">
              <img src={deck.authorAvatar} alt={deck.authorName} className="size-5 rounded-full bg-slate-100" />
              <span className="text-sm text-slate-500">{deck.authorName}</span>
              <span className="text-slate-300">·</span>
              <span className="text-sm text-slate-400">Updated {formatDate(deck.updatedAt)}</span>
            </div>

            {/* Stats row */}
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5">
              <span className="flex items-center gap-1.5 text-sm text-slate-500">
                <BookOpen size={14} className="text-slate-400" />
                {deck.cardCount} cards
              </span>
              {deck.ratingCount > 0 && (
                <span className="flex items-center gap-1.5 text-sm text-slate-500">
                  <Star size={14} className="fill-amber-400 text-amber-400" />
                  {deck.rating.toFixed(1)}
                  <span className="text-slate-400">({deck.ratingCount})</span>
                </span>
              )}
              <span className="flex items-center gap-1.5 text-sm text-slate-500">
                <Users size={14} className="text-slate-400" />
                {deck.studyCount.toLocaleString()} sessions
              </span>
              <span className={cn(
                'flex items-center gap-1 text-sm',
                deck.visibility === 'public' ? 'text-emerald-600' : 'text-slate-400',
              )}>
                {deck.visibility === 'public'
                  ? <><Globe size={13} /> Public</>
                  : <><Lock size={13} /> Private</>
                }
              </span>
            </div>
          </div>
        </div>

        {/* Description */}
        {deck.description && (
          <p className="mt-5 text-sm leading-relaxed text-slate-600">{deck.description}</p>
        )}

        {/* Tags */}
        {deck.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-1.5">
            <Tag size={13} className="text-slate-400" />
            {deck.tags.map((tag) => (
              <Badge key={tag} variant="default" size="sm">#{tag}</Badge>
            ))}
          </div>
        )}

        {/* Language */}
        {deck.language && (
          <div className="mt-3 flex flex-wrap gap-2">
            <Badge variant="primary" size="sm">{deck.language}</Badge>
            {deck.targetLanguage && (
              <>
                <span className="text-slate-300">→</span>
                <Badge variant="violet" size="sm">{deck.targetLanguage}</Badge>
              </>
            )}
          </div>
        )}
      </motion.div>

      {/* Progress block */}
      {deck.progress.percentage > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="mt-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200/60"
        >
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-display text-sm font-bold text-slate-900">Your progress</h2>
            <span className="text-sm font-semibold text-indigo-600">{deck.progress.percentage}%</span>
          </div>
          <Progress value={deck.progress.percentage} size="md" animated />
          <div className="mt-3 grid grid-cols-3 gap-2 text-center">
            {[
              { label: 'Learned',     value: deck.progress.learned,    color: 'text-emerald-600' },
              { label: 'Reviewing',   value: deck.progress.reviewing,  color: 'text-amber-600' },
              { label: 'Not started', value: deck.progress.notStarted, color: 'text-slate-400' },
            ].map(({ label, value, color }) => (
              <div key={label} className="rounded-xl bg-slate-50 py-2.5">
                <p className={cn('font-display text-lg font-bold', color)}>{value}</p>
                <p className="text-xs text-slate-400">{label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Study mode actions */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.15 }}
        className="mt-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200/60"
      >
        <h2 className="mb-4 font-display text-sm font-bold text-slate-900">Study this deck</h2>
        <div className="flex flex-wrap gap-2">
          {(['flashcards', 'quiz', 'match', 'write'] as const).map((mode) => (
            <StudyModeButton key={mode} mode={mode} deckId={deck.id} />
          ))}
        </div>
      </motion.div>

      {/* Cards preview */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="mt-4 rounded-2xl bg-white shadow-sm ring-1 ring-slate-200/60 overflow-hidden"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
          <h2 className="font-display text-sm font-bold text-slate-900">
            Cards
            <span className="ml-2 text-sm font-normal text-slate-400">({deck.cardCount})</span>
          </h2>
          {isOwner && (
            <Link
              to={ROUTES.EDIT_DECK.replace(':id', deck.id)}
              className="text-xs font-medium text-indigo-600 hover:text-indigo-700 no-underline"
            >
              Edit cards
            </Link>
          )}
        </div>

        {cardsLoading ? (
          <div className="p-5">
            <LoadingState variant="dots" text="Loading cards…" />
          </div>
        ) : (cards ?? []).length === 0 ? (
          <div className="p-5">
            <EmptyState
              icon={<RotateCcw size={20} />}
              title="No cards yet"
              description="Add cards to start studying this deck."
            />
          </div>
        ) : (
          <>
            <div className="divide-y divide-slate-100">
              {visibleCards.map((card, i) => (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.04 }}
                  className="flex items-center gap-4 px-5 py-3.5 hover:bg-slate-50 transition-colors"
                >
                  <span className="w-5 shrink-0 text-xs font-medium text-slate-300">
                    {card.position}
                  </span>
                  <div className="flex min-w-0 flex-1 flex-col gap-0.5 sm:flex-row sm:gap-4">
                    <p className="flex-1 text-sm font-medium text-slate-800 truncate sm:truncate-none">{card.front}</p>
                    <p className="flex-1 text-sm text-slate-500 truncate sm:truncate-none">{card.back}</p>
                  </div>
                  <span className={cn(
                    'shrink-0 rounded-full px-2 py-0.5 text-xs font-medium',
                    MASTERY_COLOR[card.masteryLevel],
                  )}>
                    {MASTERY_LABEL[card.masteryLevel]}
                  </span>
                </motion.div>
              ))}
            </div>

            {(cards ?? []).length > 6 && (
              <button
                onClick={() => setCardsExpanded((v) => !v)}
                className="flex w-full items-center justify-center gap-1.5 border-t border-slate-100 py-3 text-sm font-medium text-indigo-600 hover:bg-indigo-50 transition-colors"
              >
                {cardsExpanded ? (
                  <><ChevronUp size={15} /> Show less</>
                ) : (
                  <><ChevronDown size={15} /> Show all {deck.cardCount} cards</>
                )}
              </button>
            )}
          </>
        )}
      </motion.div>
    </div>
  )
}
