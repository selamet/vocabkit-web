import { useState, useMemo, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X, CheckCircle2, XCircle } from 'lucide-react'
import { cardService } from '@/services/cardService'
import { studyService } from '@/services/studyService'
import { deckService } from '@/services/deckService'
import { useAsync } from '@/hooks/useAsync'
import type { Flashcard, CardResult } from '@/types'
import { ROUTES } from '@/constants/routes'
import LoadingState from '@/components/ui/LoadingState'
import StudyComplete from './StudyComplete'
import { cn } from '@/utils/cn'

function buildOptions(current: Flashcard, all: Flashcard[]): string[] {
  const wrong = all
    .filter((c) => c.id !== current.id)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3)
    .map((c) => c.back)
  return [...wrong, current.back].sort(() => Math.random() - 0.5)
}

export default function QuizPage() {
  const { deckId } = useParams<{ deckId: string }>()
  const navigate   = useNavigate()

  const { data: cards, loading } = useAsync(() => cardService.getByDeckId(deckId!), [deckId])
  const { data: deck }           = useAsync(() => deckService.getById(deckId!), [deckId])

  const [index,    setIndex]    = useState(0)
  const [selected, setSelected] = useState<string | null>(null)
  const [results,  setResults]  = useState<CardResult[]>([])
  const [done,     setDone]     = useState(false)
  const [session,  setSession]  = useState<Awaited<ReturnType<typeof studyService.completeSession>> | null>(null)
  const [startAt]               = useState(() => Date.now())

  const card    = cards?.[index]
  const total   = cards?.length ?? 0
  const options = useMemo(
    () => (card && cards ? buildOptions(card, cards) : []),
    [card, cards],
  )

  const answered = selected !== null
  const isCorrect = selected === card?.back

  const handleSelect = useCallback(async (opt: string) => {
    if (answered || !card) return
    setSelected(opt)

    const correct = opt === card.back
    const result: CardResult = {
      cardId: card.id,
      rating: correct ? 'good' : 'again',
      timeSpent: Math.round((Date.now() - startAt) / 1000),
    }
    const next = [...results, result]

    setTimeout(async () => {
      if (index + 1 >= total) {
        const s = await studyService.completeSession({
          deckId: deckId!,
          deckTitle: deck?.title ?? '',
          mode: 'quiz',
          correctCount: next.filter((r) => r.rating === 'good').length,
          wrongCount: next.filter((r) => r.rating === 'again').length,
          skippedCount: 0,
          duration: Math.round((Date.now() - startAt) / 1000),
          cardResults: next,
        })
        setResults(next)
        setSession(s)
        setDone(true)
      } else {
        setResults(next)
        setSelected(null)
        setIndex((i) => i + 1)
      }
    }, 900)
  }, [answered, card, results, index, total, deckId, deck, startAt])

  if (loading) return <StudyLayout deckId={deckId!}><LoadingState variant="dots" text="Loading…" className="py-32" /></StudyLayout>
  if (!cards || cards.length < 2) return <StudyLayout deckId={deckId!}><p className="py-32 text-center text-slate-500">Need at least 2 cards for quiz mode.</p></StudyLayout>
  if (done && session) return <StudyComplete session={session} deckId={deckId!} />

  const progress = ((index) / total) * 100

  return (
    <StudyLayout deckId={deckId!}>
      {/* Header */}
      <div className="mb-8 flex items-center gap-4">
        <button
          onClick={() => navigate(ROUTES.DECK_DETAIL.replace(':id', deckId!))}
          aria-label="Exit study session"
          className="rounded-xl p-2 text-slate-400 hover:bg-slate-100 transition-colors"
        >
          <X size={18} aria-hidden />
        </button>
        <div className="flex-1">
          <div className="h-2 overflow-hidden rounded-full bg-slate-200">
            <motion.div
              className="h-full rounded-full bg-violet-500"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>
          <p className="mt-1 text-right text-xs text-slate-400">{index + 1} / {total}</p>
        </div>
      </div>

      {/* Question */}
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.22 }}
        >
          <div className="mb-8 rounded-3xl bg-white p-8 text-center shadow-sm ring-1 ring-slate-200/60">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-violet-500">
              Question {index + 1}
            </p>
            <p className="font-display text-2xl font-bold text-slate-900">{card?.front}</p>
          </div>

          {/* Options */}
          <div className="grid gap-3 sm:grid-cols-2">
            {options.map((opt) => {
              const isSelected = selected === opt
              const showCorrect = answered && opt === card?.back
              const showWrong   = answered && isSelected && !isCorrect

              return (
                <motion.button
                  key={opt}
                  onClick={() => handleSelect(opt)}
                  whileTap={!answered ? { scale: 0.98 } : {}}
                  className={cn(
                    'relative flex items-center gap-3 rounded-2xl border-2 px-5 py-4 text-left text-sm font-medium transition-all duration-200',
                    !answered
                      ? 'border-slate-200 bg-white text-slate-700 hover:border-violet-300 hover:shadow-sm'
                      : showCorrect
                      ? 'border-emerald-400 bg-emerald-50 text-emerald-800'
                      : showWrong
                      ? 'border-rose-400 bg-rose-50 text-rose-700'
                      : 'border-slate-100 bg-slate-50 text-slate-400',
                  )}
                >
                  {answered && showCorrect && <CheckCircle2 size={16} className="shrink-0 text-emerald-500" />}
                  {answered && showWrong   && <XCircle      size={16} className="shrink-0 text-rose-500" />}
                  {opt}
                </motion.button>
              )
            })}
          </div>

          {/* Feedback */}
          <AnimatePresence>
            {answered && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className={cn(
                  'mt-4 rounded-2xl px-5 py-3 text-center text-sm font-semibold',
                  isCorrect
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'bg-rose-50 text-rose-600',
                )}
              >
                {isCorrect ? '✓ Correct!' : `✗ The answer was: ${card?.back}`}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>
    </StudyLayout>
  )
}

function StudyLayout({ children }: { children: React.ReactNode; deckId?: string }) {
  return (
    <div className="mx-auto max-w-2xl px-4 py-6">
      {children}
    </div>
  )
}
