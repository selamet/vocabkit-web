import { Link } from 'react-router-dom'
import { RotateCcw, CheckSquare, Shuffle, PenLine } from 'lucide-react'
import type { StudyMode } from '@/types'
import { cn } from '@/utils/cn'

interface StudyModeButtonProps {
  mode: StudyMode
  deckId: string
  size?: 'sm' | 'md'
}

const MODE_META = {
  flashcards: { label: 'Flashcards', icon: RotateCcw, color: 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100', route: (id: string) => `/study/${id}/flashcards` },
  quiz:       { label: 'Quiz',       icon: CheckSquare, color: 'bg-violet-50 text-violet-600 hover:bg-violet-100', route: (id: string) => `/study/${id}/quiz` },
  match:      { label: 'Match',      icon: Shuffle,     color: 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100', route: (id: string) => `/study/${id}/match` },
  write:      { label: 'Write',      icon: PenLine,     color: 'bg-amber-50 text-amber-600 hover:bg-amber-100', route: (id: string) => `/study/${id}/write` },
}

export default function StudyModeButton({ mode, deckId, size = 'md' }: StudyModeButtonProps) {
  const meta = MODE_META[mode]
  const Icon = meta.icon

  return (
    <Link
      to={meta.route(deckId)}
      className={cn(
        'inline-flex items-center gap-2 rounded-xl font-medium transition-colors no-underline',
        meta.color,
        size === 'sm' ? 'px-3 py-1.5 text-xs' : 'px-4 py-2 text-sm',
      )}
    >
      <Icon size={size === 'sm' ? 13 : 15} />
      {meta.label}
    </Link>
  )
}
