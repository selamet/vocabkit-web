import { useState, useRef, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ArrowRight, CheckCircle2, XCircle } from 'lucide-react'
import { cardService } from '@/services/cardService'
import { studyService } from '@/services/studyService'
import { deckService } from '@/services/deckService'
import { useAsync } from '@/hooks/useAsync'
import type { CardResult } from '@/types'
import { ROUTES } from '@/constants/routes'
import LoadingState from '@/components/ui/LoadingState'
import StudyComplete from './StudyComplete'
import { cn } from '@/utils/cn'

function normalize(s: string) {
  return s.trim().toLowerCase().replace(/[^\w\s]/g, '')
}

export default function WritePage() {
  const { deckId } = useParams<{ deckId: string }>()
  const navigate   = useNavigate()

  const { data: cards, loading } = useAsync(() => cardService.getByDeckId(deckId!), [deckId])
  const { data: deck }           = useAsync(() => deckService.getById(deckId!), [deckId])

  const [index,   setIndex]   = useState(0)
  const [input,   setInput]   = useState('')
  const [checked, setChecked] = useState(false)
  const [results, setResults] = useState<CardResult[]>([])
  const [done,    setDone]    = useState(false)
  const [session, setSession] = useState<Awaited<ReturnType<typeof studyService.completeSession>> | null>(null)
  const [startAt]             = useState(() => Date.now())
  const inputRef              = useRef<HTMLInputElement>(null)

  const card    = cards?.[index]
  const total   = cards?.length ?? 0
  const correct = checked ? normalize(input) === normalize(card?.back ?? '') : null

  const handleCheck = useCallback(() => {
    if (!input.trim() || !card) return
    setChecked(true)
  }, [input, card])

  const handleNext = useCallback(async () => {
    if (!card) return
    const isCorrect = normalize(input) === normalize(card.back)
    const result: CardResult = {
      cardId: card.id,
      rating: isCorrect ? 'good' : 'again',
      timeSpent: Math.round((Date.now() - startAt) / 1000),
    }
    const next = [...results, result]

    if (index + 1 >= total) {
      const s = await studyService.completeSession({
        deckId: deckId!,
        deckTitle: deck?.title ?? '',
        mode: 'write',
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
      setIndex((i) => i + 1)
      setInput('')
      setChecked(false)
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }, [card, input, results, index, total, deckId, deck, startAt])

  if (loading) return <div className="py-32 text-center"><LoadingState variant="dots" text="Loading…" /></div>
  if (!cards || cards.length === 0) return <div className="py-32 text-center text-slate-500">No cards in this deck.</div>
  if (done && session) return <StudyComplete session={session} deckId={deckId!} />

  const progress = (index / total) * 100

  return (
    <div className="mx-auto max-w-xl px-4 py-6">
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
              className="h-full rounded-full bg-amber-500"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>
          <p className="mt-1 text-right text-xs text-slate-400">{index + 1} / {total}</p>
        </div>
      </div>

      {/* Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.22 }}
        >
          {/* Prompt */}
          <div className="mb-6 rounded-3xl bg-white p-8 text-center shadow-sm ring-1 ring-slate-200/60">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-amber-500">Write the answer</p>
            <p className="font-display text-2xl font-bold text-slate-900">{card?.front}</p>
            {card?.hint && !checked && (
              <p className="mt-3 text-sm text-slate-400 italic">💡 {card.hint}</p>
            )}
          </div>

          {/* Input */}
          <div className="space-y-3">
            <input
              ref={inputRef}
              autoFocus
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') { if (checked) handleNext(); else handleCheck() }
              }}
              disabled={checked}
              placeholder="Type your answer…"
              className={cn(
                'w-full rounded-2xl border-2 bg-white px-5 py-4 text-base font-medium placeholder:text-slate-400 focus:outline-none transition-all',
                !checked
                  ? 'border-slate-200 focus:border-amber-400 focus:ring-0'
                  : correct
                  ? 'border-emerald-400 bg-emerald-50 text-emerald-800'
                  : 'border-rose-400 bg-rose-50 text-rose-700',
              )}
            />

            {/* Feedback */}
            <AnimatePresence>
              {checked && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className={cn(
                    'overflow-hidden rounded-2xl px-5 py-4',
                    correct ? 'bg-emerald-50' : 'bg-rose-50',
                  )}
                >
                  <div className="flex items-center gap-2 mb-1">
                    {correct
                      ? <CheckCircle2 size={16} className="text-emerald-500" />
                      : <XCircle      size={16} className="text-rose-500" />
                    }
                    <span className={cn('text-sm font-semibold', correct ? 'text-emerald-700' : 'text-rose-600')}>
                      {correct ? 'Correct!' : 'Not quite'}
                    </span>
                  </div>
                  {!correct && (
                    <p className="text-sm text-rose-600">
                      Correct answer: <span className="font-semibold">{card?.back}</span>
                    </p>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Action button */}
            <button
              onClick={checked ? handleNext : handleCheck}
              disabled={!input.trim()}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-amber-500 py-3.5 text-sm font-semibold text-white hover:bg-amber-600 disabled:opacity-40 disabled:cursor-not-allowed transition-all active:scale-[0.98]"
            >
              {checked ? (
                <><ArrowRight size={16} /> {index + 1 < total ? 'Next card' : 'See results'}</>
              ) : (
                'Check answer'
              )}
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
