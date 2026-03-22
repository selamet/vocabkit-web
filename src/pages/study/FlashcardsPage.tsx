import { useState, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X, RotateCcw, ChevronLeft, ChevronRight } from 'lucide-react'
import { cardService } from '@/services/cardService'
import { studyService } from '@/services/studyService'
import { deckService } from '@/services/deckService'
import { useAsync } from '@/hooks/useAsync'
import type { ReviewRating, CardResult } from '@/types'
import { ROUTES } from '@/constants/routes'
import LoadingState from '@/components/ui/LoadingState'
import StudyComplete from './StudyComplete'
import { cn } from '@/utils/cn'

const RATINGS: { value: ReviewRating; label: string; color: string; key: string }[] = [
  { value: 'again', label: 'Again', color: 'bg-rose-100 text-rose-600 hover:bg-rose-200',   key: '1' },
  { value: 'hard',  label: 'Hard',  color: 'bg-amber-100 text-amber-700 hover:bg-amber-200', key: '2' },
  { value: 'good',  label: 'Good',  color: 'bg-sky-100 text-sky-600 hover:bg-sky-200',       key: '3' },
  { value: 'easy',  label: 'Easy',  color: 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200', key: '4' },
]

export default function FlashcardsPage() {
  const { deckId } = useParams<{ deckId: string }>()
  const navigate   = useNavigate()

  const { data: cards, loading: cardsLoading } = useAsync(() => cardService.getByDeckId(deckId!), [deckId])
  const { data: deck }                          = useAsync(() => deckService.getById(deckId!), [deckId])

  const [index,    setIndex]    = useState(0)
  const [flipped,  setFlipped]  = useState(false)
  const [results,  setResults]  = useState<CardResult[]>([])
  const [done,     setDone]     = useState(false)
  const [session,  setSession]  = useState<Awaited<ReturnType<typeof studyService.completeSession>> | null>(null)
  const [startAt]               = useState(() => Date.now())

  const card = cards?.[index]
  const total = cards?.length ?? 0

  const handleFlip = useCallback(() => setFlipped((v) => !v), [])

  const handleRate = useCallback(async (rating: ReviewRating) => {
    if (!card) return
    const result: CardResult = {
      cardId: card.id,
      rating,
      timeSpent: Math.round((Date.now() - startAt) / 1000),
    }
    const next = [...results, result]
    setResults(next)
    setFlipped(false)

    if (index + 1 >= total) {
      const correct = next.filter((r) => r.rating === 'good' || r.rating === 'easy').length
      const s = await studyService.completeSession({
        deckId: deckId!,
        deckTitle: deck?.title ?? '',
        mode: 'flashcards',
        correctCount: correct,
        wrongCount: next.filter((r) => r.rating === 'again').length,
        skippedCount: next.filter((r) => r.rating === 'hard').length,
        duration: Math.round((Date.now() - startAt) / 1000),
        cardResults: next,
      })
      setSession(s)
      setDone(true)
    } else {
      setTimeout(() => setIndex((i) => i + 1), 150)
    }
  }, [card, results, index, total, deckId, deck, startAt])

  if (cardsLoading) return <StudyLayout><LoadingState variant="dots" text="Loading cards…" className="py-32" /></StudyLayout>
  if (!cards || cards.length === 0) return <StudyLayout><p className="py-32 text-center text-slate-500">No cards in this deck.</p></StudyLayout>
  if (done && session) return <StudyComplete session={session} deckId={deckId!} />

  const progress = (index / total) * 100

  return (
    <StudyLayout>
      {/* Top bar */}
      <div className="mb-6 flex items-center gap-4">
        <button
          onClick={() => navigate(ROUTES.DECK_DETAIL.replace(':id', deckId!))}
          aria-label="Exit study session"
          className="rounded-xl p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
        >
          <X size={18} aria-hidden />
        </button>

        {/* Progress bar */}
        <div className="flex-1">
          <div className="h-2 overflow-hidden rounded-full bg-slate-200">
            <motion.div
              className="h-full rounded-full bg-indigo-500"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>
          <p className="mt-1 text-right text-xs text-slate-400">{index + 1} / {total}</p>
        </div>
      </div>

      {/* Card */}
      <div className="flex flex-1 flex-col items-center justify-center">
        <div
          role="button"
          tabIndex={0}
          aria-label={flipped ? `Back: ${card?.back}` : `Front: ${card?.front}. Press Space or Enter to flip.`}
          className="relative w-full max-w-lg cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-500 rounded-3xl"
          style={{ perspective: '1200px' }}
          onClick={handleFlip}
          onKeyDown={(e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); handleFlip() } }}
        >
          <motion.div
            animate={{ rotateY: flipped ? 180 : 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
            style={{ transformStyle: 'preserve-3d' }}
            className="relative"
          >
            {/* Front */}
            <CardFace side="front" flipped={flipped}>
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-4">Term</p>
              <p className="font-display text-3xl font-bold text-slate-900 text-center leading-snug">
                {card?.front}
              </p>
              {card?.hint && (
                <p className="mt-4 text-sm text-slate-400 italic text-center">💡 {card.hint}</p>
              )}
              <p className="mt-6 text-xs text-slate-400">Tap to reveal</p>
            </CardFace>

            {/* Back */}
            <CardFace side="back" flipped={flipped}>
              <p className="text-xs font-semibold uppercase tracking-widest text-indigo-400 mb-4">Definition</p>
              <p className="font-display text-2xl font-semibold text-white text-center leading-snug">
                {card?.back}
              </p>
            </CardFace>
          </motion.div>
        </div>

        {/* Nav arrows (before flip) */}
        {!flipped && (
          <div className="mt-6 flex items-center gap-4">
            <button
              onClick={(e) => { e.stopPropagation(); setIndex((i) => Math.max(0, i - 1)); setFlipped(false) }}
              disabled={index === 0}
              className="rounded-full p-2 text-slate-400 hover:bg-slate-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); handleFlip() }}
              className="flex items-center gap-2 rounded-full border border-slate-200 px-5 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors"
            >
              <RotateCcw size={14} /> Flip
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); setIndex((i) => Math.min(total - 1, i + 1)); setFlipped(false) }}
              disabled={index === total - 1}
              className="rounded-full p-2 text-slate-400 hover:bg-slate-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        )}

        {/* Rating buttons (after flip) */}
        <AnimatePresence>
          {flipped && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.2 }}
              className="mt-6 flex flex-wrap justify-center gap-2 sm:gap-3"
            >
              {RATINGS.map((r) => (
                <button
                  key={r.value}
                  onClick={() => handleRate(r.value)}
                  className={cn(
                    'flex flex-col items-center gap-0.5 rounded-2xl px-4 py-3 text-sm font-semibold transition-all active:scale-95 sm:px-5',
                    r.color,
                  )}
                >
                  {r.label}
                  <span className="text-xs font-normal opacity-60">{r.key}</span>
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </StudyLayout>
  )
}

function CardFace({ side, flipped, children }: { side: 'front' | 'back'; flipped: boolean; children: React.ReactNode }) {
  const isBack = side === 'back'
  return (
    <div
      style={{ backfaceVisibility: 'hidden', transform: isBack ? 'rotateY(180deg)' : undefined }}
      className={cn(
        'flex min-h-72 w-full flex-col items-center justify-center rounded-3xl p-8 shadow-xl',
        isBack
          ? 'absolute inset-0 bg-gradient-to-br from-indigo-600 to-violet-600 text-white'
          : 'bg-white',
        isBack && !flipped && 'pointer-events-none',
      )}
    >
      {children}
    </div>
  )
}

function StudyLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-2xl flex-col px-4 py-6">
      {children}
    </div>
  )
}
