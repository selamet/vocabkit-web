import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Star, BookOpen, Users } from 'lucide-react'
import type { Deck } from '@/types'
import { ROUTES } from '@/constants/routes'
import Badge from '@/components/ui/Badge'
import Progress from '@/components/ui/Progress'
import { cn } from '@/utils/cn'

interface DeckCardProps {
  deck: Deck
  className?: string
}

export default function DeckCard({ deck, className }: DeckCardProps) {
  const href = ROUTES.DECK_DETAIL.replace(':id', deck.id)

  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.15 }}
      className={cn('group relative', className)}
    >
      <Link to={href} className="block rounded-2xl bg-white p-5 no-underline shadow-sm ring-1 ring-slate-200/60 transition-shadow hover:shadow-lg hover:shadow-indigo-900/8 hover:ring-indigo-200">
        {/* Color band + emoji */}
        <div
          className="mb-4 flex h-24 items-center justify-center rounded-xl"
          style={{ backgroundColor: deck.coverColor + '18' }}
        >
          <span className="text-4xl">{deck.emoji}</span>
        </div>

        {/* Title */}
        <h3 className="line-clamp-2 font-display text-sm font-semibold text-slate-900 group-hover:text-indigo-700 transition-colors">
          {deck.title}
        </h3>

        {/* Author */}
        <div className="mt-1 flex items-center gap-1.5">
          <img src={deck.authorAvatar} alt={deck.authorName} className="size-4 rounded-full bg-slate-100" />
          <span className="text-xs text-slate-400">{deck.authorName}</span>
        </div>

        {/* Progress bar (if started) */}
        {deck.progress.percentage > 0 && (
          <div className="mt-3">
            <Progress value={deck.progress.percentage} size="sm" animated={false} />
            <p className="mt-1 text-xs text-slate-400">
              {deck.progress.learned}/{deck.progress.total} learned
            </p>
          </div>
        )}

        {/* Footer */}
        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-xs text-slate-400">
              <BookOpen size={12} />
              {deck.cardCount}
            </span>
            {deck.ratingCount > 0 && (
              <span className="flex items-center gap-1 text-xs text-slate-400">
                <Star size={12} className="fill-amber-400 text-amber-400" />
                {deck.rating.toFixed(1)}
              </span>
            )}
            {deck.studyCount > 0 && (
              <span className="flex items-center gap-1 text-xs text-slate-400">
                <Users size={12} />
                {deck.studyCount.toLocaleString()}
              </span>
            )}
          </div>
          <Badge variant={deck.visibility === 'private' ? 'default' : 'primary'} size="sm">
            {deck.visibility}
          </Badge>
        </div>
      </Link>
    </motion.div>
  )
}
