import { useState, useEffect, useMemo, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Timer } from 'lucide-react'
import { cardService } from '@/services/cardService'
import { studyService } from '@/services/studyService'
import { deckService } from '@/services/deckService'
import { useAsync } from '@/hooks/useAsync'
import { ROUTES } from '@/constants/routes'
import LoadingState from '@/components/ui/LoadingState'
import StudyComplete from './StudyComplete'
import { cn } from '@/utils/cn'

interface Tile {
  id: string
  text: string
  cardId: string
  side: 'front' | 'back'
  matched: boolean
}

function buildTiles(cards: { id: string; front: string; back: string }[]): Tile[] {
  const sample = cards.slice(0, 6)
  const tiles: Tile[] = [
    ...sample.map((c) => ({ id: `f-${c.id}`, text: c.front, cardId: c.id, side: 'front' as const, matched: false })),
    ...sample.map((c) => ({ id: `b-${c.id}`, text: c.back,  cardId: c.id, side: 'back'  as const, matched: false })),
  ]
  return tiles.sort(() => Math.random() - 0.5)
}

export default function MatchPage() {
  const { deckId } = useParams<{ deckId: string }>()
  const navigate   = useNavigate()

  const { data: cards, loading } = useAsync(() => cardService.getByDeckId(deckId!), [deckId])
  const { data: deck }           = useAsync(() => deckService.getById(deckId!), [deckId])

  const [tiles,     setTiles]     = useState<Tile[]>([])
  const [selected,  setSelected]  = useState<string | null>(null)
  const [wrongPair, setWrongPair] = useState<string[]>([])
  const [elapsed,   setElapsed]   = useState(0)
  const [running,   setRunning]   = useState(false)
  const [done,      setDone]      = useState(false)
  const [session,   setSession]   = useState<Awaited<ReturnType<typeof studyService.completeSession>> | null>(null)
  const [errors,    setErrors]    = useState(0)
  const [_startAt]                = useState(Date.now())

  useEffect(() => {
    if (cards) { setTiles(buildTiles(cards)); setRunning(true) }
  }, [cards])

  useEffect(() => {
    if (!running) return
    const t = setInterval(() => setElapsed((e) => e + 1), 1000)
    return () => clearInterval(t)
  }, [running])

  const matched  = useMemo(() => tiles.filter((t) => t.matched).length, [tiles])
  const allDone  = tiles.length > 0 && matched === tiles.length

  useEffect(() => {
    if (!allDone || done) return
    setRunning(false)
    studyService.completeSession({
      deckId: deckId!,
      deckTitle: deck?.title ?? '',
      mode: 'match',
      correctCount: tiles.length / 2,
      wrongCount: errors,
      skippedCount: 0,
      duration: elapsed,
      cardResults: [],
    }).then((s) => { setSession(s); setDone(true) })
  }, [allDone, done, deckId, deck, tiles, errors, elapsed])

  const handleSelect = useCallback((tileId: string) => {
    const tile = tiles.find((t) => t.id === tileId)
    if (!tile || tile.matched || wrongPair.length > 0) return

    if (!selected) { setSelected(tileId); return }
    if (selected === tileId) { setSelected(null); return }

    const selTile = tiles.find((t) => t.id === selected)!

    if (selTile.cardId === tile.cardId && selTile.side !== tile.side) {
      // Correct pair
      setTiles((prev) => prev.map((t) =>
        t.id === tileId || t.id === selected ? { ...t, matched: true } : t,
      ))
      setSelected(null)
    } else {
      // Wrong pair
      setWrongPair([selected, tileId])
      setErrors((e) => e + 1)
      setTimeout(() => { setWrongPair([]); setSelected(null) }, 700)
    }
  }, [tiles, selected, wrongPair])

  const mins = Math.floor(elapsed / 60)
  const secs = elapsed % 60

  if (loading) return <div className="py-32 text-center"><LoadingState variant="dots" text="Loading…" /></div>
  if (!cards || cards.length < 2) return <div className="py-32 text-center text-slate-500">Need at least 2 cards for match mode.</div>
  if (done && session) return <StudyComplete session={session} deckId={deckId!} />

  return (
    <div className="mx-auto max-w-2xl px-4 py-6">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <button
          onClick={() => navigate(ROUTES.DECK_DETAIL.replace(':id', deckId!))}
          aria-label="Exit study session"
          className="rounded-xl p-2 text-slate-400 hover:bg-slate-100 transition-colors"
        >
          <X size={18} aria-hidden />
        </button>
        <div className="flex items-center gap-2 rounded-full bg-slate-100 px-4 py-1.5 text-sm font-semibold text-slate-600">
          <Timer size={14} className="text-emerald-500" />
          {mins}:{String(secs).padStart(2, '0')}
        </div>
        <div className="text-sm text-slate-500">
          {matched / 2} / {tiles.length / 2} matched
        </div>
      </div>

      {/* Progress */}
      <div className="mb-6 h-1.5 overflow-hidden rounded-full bg-slate-200">
        <motion.div
          className="h-full rounded-full bg-emerald-500"
          animate={{ width: `${(matched / tiles.length) * 100}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Grid */}
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
        <AnimatePresence>
          {tiles.map((tile) => {
            const isSelected = selected === tile.id
            const isWrong    = wrongPair.includes(tile.id)

            return (
              <motion.button
                key={tile.id}
                layout
                onClick={() => handleSelect(tile.id)}
                aria-label={tile.text}
                aria-pressed={isSelected || tile.matched}
                aria-disabled={tile.matched}
                animate={isWrong ? { x: [-4, 4, -4, 4, 0] } : {}}
                transition={isWrong ? { duration: 0.3 } : {}}
                className={cn(
                  'relative flex min-h-20 items-center justify-center rounded-2xl p-3 text-center text-sm font-medium transition-all duration-150',
                  tile.matched
                    ? 'bg-emerald-100 text-emerald-700 ring-2 ring-emerald-300 opacity-50 cursor-default'
                    : isWrong
                    ? 'bg-rose-100 text-rose-600 ring-2 ring-rose-300'
                    : isSelected
                    ? 'bg-indigo-100 text-indigo-700 ring-2 ring-indigo-400 shadow-sm'
                    : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-indigo-50 hover:ring-indigo-200 hover:shadow-sm',
                )}
              >
                {tile.matched && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute right-1.5 top-1.5 text-xs"
                  >✓</motion.span>
                )}
                <span className="line-clamp-3 leading-snug">{tile.text}</span>
              </motion.button>
            )
          })}
        </AnimatePresence>
      </div>

      {errors > 0 && (
        <p className="mt-4 text-center text-xs text-slate-400">{errors} mistake{errors !== 1 ? 's' : ''}</p>
      )}
    </div>
  )
}
