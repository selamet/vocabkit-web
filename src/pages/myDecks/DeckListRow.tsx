import { Link } from 'react-router-dom'
import { BookOpen, Star, MoreHorizontal, Edit2, Trash2, Globe, Lock } from 'lucide-react'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Deck } from '@/types'
import { ROUTES } from '@/constants/routes'
import Progress from '@/components/ui/Progress'
import { cn } from '@/utils/cn'

interface DeckListRowProps {
  deck: Deck
}

export default function DeckListRow({ deck }: DeckListRowProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const detailHref = ROUTES.DECK_DETAIL.replace(':id', deck.id)
  const editHref   = ROUTES.EDIT_DECK.replace(':id', deck.id)

  return (
    <div className="group relative flex items-center gap-4 rounded-2xl border border-slate-200 bg-white px-4 py-3.5 hover:border-indigo-200 hover:shadow-sm transition-all">
      {/* Emoji */}
      <div
        className="flex size-11 shrink-0 items-center justify-center rounded-xl text-xl"
        style={{ backgroundColor: deck.coverColor + '18' }}
      >
        {deck.emoji}
      </div>

      {/* Info */}
      <div className="min-w-0 flex-1">
        <Link
          to={detailHref}
          className="block truncate font-display text-sm font-semibold text-slate-900 hover:text-indigo-700 transition-colors no-underline"
        >
          {deck.title}
        </Link>

        <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5">
          <span className="flex items-center gap-1 text-xs text-slate-400">
            <BookOpen size={11} /> {deck.cardCount} cards
          </span>
          {deck.ratingCount > 0 && (
            <span className="flex items-center gap-1 text-xs text-slate-400">
              <Star size={11} className="fill-amber-400 text-amber-400" />
              {deck.rating.toFixed(1)}
            </span>
          )}
          <span className={cn(
            'flex items-center gap-1 text-xs',
            deck.visibility === 'public' ? 'text-emerald-500' : 'text-slate-400',
          )}>
            {deck.visibility === 'public'
              ? <><Globe size={11} /> Public</>
              : <><Lock size={11} /> Private</>
            }
          </span>
        </div>
      </div>

      {/* Progress */}
      {deck.progress.percentage > 0 && (
        <div className="hidden w-28 sm:block">
          <Progress value={deck.progress.percentage} size="sm" animated={false} />
          <p className="mt-0.5 text-right text-xs text-slate-400">{deck.progress.percentage}%</p>
        </div>
      )}

      {/* Actions menu */}
      <div className="relative shrink-0">
        <button
          onClick={() => setMenuOpen((v) => !v)}
          className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
          aria-label="Deck options"
        >
          <MoreHorizontal size={16} />
        </button>

        <AnimatePresence>
          {menuOpen && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={() => setMenuOpen(false)}
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: -4 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -4 }}
                transition={{ duration: 0.12 }}
                className="absolute right-0 top-8 z-20 w-40 rounded-xl border border-slate-200 bg-white py-1 shadow-lg"
              >
                <Link
                  to={editHref}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 no-underline"
                >
                  <Edit2 size={14} /> Edit deck
                </Link>
                <button
                  onClick={() => setMenuOpen(false)}
                  className="flex w-full items-center gap-2.5 px-3 py-2 text-sm text-rose-500 hover:bg-rose-50"
                >
                  <Trash2 size={14} /> Delete
                </button>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
