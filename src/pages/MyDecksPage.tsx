import { useState } from 'react'
import { Link } from 'react-router-dom'
import { usePageTitle } from '@/hooks/usePageTitle'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, BookOpen, Globe, Lock, Search, LayoutGrid, List, X } from 'lucide-react'
import { deckService } from '@/services/deckService'
import { useAsync } from '@/hooks/useAsync'
import { ROUTES } from '@/constants/routes'
import type { Deck } from '@/types'
import DeckCard from '@/components/common/DeckCard'
import EmptyState from '@/components/ui/EmptyState'
import { SkeletonCard } from '@/components/ui/LoadingState'
import { Tabs, TabList, Tab, TabPanel } from '@/components/ui/Tabs'
import DeckListRow from './myDecks/DeckListRow'
import { cn } from '@/utils/cn'

type ViewMode = 'grid' | 'list'

export default function MyDecksPage() {
  const [query,    setQuery]    = useState('')
  const [viewMode, setViewMode] = useState<ViewMode>('grid')

  usePageTitle('My Decks')
  const { data: decks, loading } = useAsync(() => deckService.getMyDecks())

  const filtered = (decks ?? []).filter((d) =>
    d.title.toLowerCase().includes(query.toLowerCase()),
  )

  const published = filtered.filter((d) => d.visibility === 'public')
  const privateD  = filtered.filter((d) => d.visibility === 'private')

  return (
    <div>
      {/* Page header */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900">My Decks</h1>
          <p className="mt-1 text-sm text-slate-500">
            {loading ? '…' : `${decks?.length ?? 0} deck${decks?.length !== 1 ? 's' : ''} total`}
          </p>
        </div>
        <Link
          to={ROUTES.CREATE_DECK}
          className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 transition-colors no-underline"
        >
          <Plus size={16} />
          New deck
        </Link>
      </div>

      {/* Search + view toggle */}
      <div className="mb-6 flex gap-3">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          <input
            placeholder="Search my decks…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-9 text-sm text-slate-800 placeholder:text-slate-400 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* View mode toggle */}
        <div className="flex rounded-xl border border-slate-200 bg-white p-1">
          {([['grid', LayoutGrid], ['list', List]] as [ViewMode, React.ElementType][]).map(([mode, Icon]) => (
            <button
              key={mode}
              onClick={() => setViewMode(mode)}
              className={cn(
                'rounded-lg p-2 transition-colors',
                viewMode === mode
                  ? 'bg-indigo-50 text-indigo-600'
                  : 'text-slate-400 hover:text-slate-600',
              )}
              aria-label={`${mode} view`}
            >
              <Icon size={16} />
            </button>
          ))}
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div className={viewMode === 'grid'
          ? 'grid gap-4 sm:grid-cols-2 lg:grid-cols-3'
          : 'space-y-3'
        }>
          {Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      )}

      {/* Empty — no decks at all */}
      {!loading && (decks ?? []).length === 0 && (
        <EmptyState
          icon={<BookOpen size={26} />}
          title="No decks yet"
          description="Create your first deck and start studying. It only takes a minute."
          action={{ label: 'Create my first deck', onClick: () => {} }}
          className="py-24"
        />
      )}

      {/* Empty — filtered to nothing */}
      {!loading && (decks ?? []).length > 0 && filtered.length === 0 && (
        <EmptyState
          icon={<Search size={22} />}
          title={`No results for "${query}"`}
          description="Try a different search term."
          action={{ label: 'Clear search', onClick: () => setQuery('') }}
          className="py-16"
        />
      )}

      {/* Tabs: All / Public / Private */}
      {!loading && filtered.length > 0 && (
        <Tabs defaultValue="all">
          <TabList className="mb-6 max-w-xs">
            <Tab value="all">
              All <Counter n={filtered.length} />
            </Tab>
            <Tab value="public">
              <Globe size={13} className="mr-1 inline" />
              Public <Counter n={published.length} />
            </Tab>
            <Tab value="private">
              <Lock size={13} className="mr-1 inline" />
              Private <Counter n={privateD.length} />
            </Tab>
          </TabList>

          {(['all', 'public', 'private'] as const).map((tab) => {
            const list =
              tab === 'all'     ? filtered  :
              tab === 'public'  ? published :
                                  privateD

            return (
              <TabPanel key={tab} value={tab}>
                <DeckSection decks={list} viewMode={viewMode} tab={tab} />
              </TabPanel>
            )
          })}
        </Tabs>
      )}
    </div>
  )
}

/* ── Section ──────────────────────────────────────────────────────── */
interface DeckSectionProps {
  decks: Deck[]
  viewMode: ViewMode
  tab: string
}

function DeckSection({ decks, viewMode, tab }: DeckSectionProps) {
  if (decks.length === 0) {
    return (
      <EmptyState
        icon={tab === 'public' ? <Globe size={22} /> : <Lock size={22} />}
        title={tab === 'public' ? 'No public decks' : 'No private decks'}
        description={
          tab === 'public'
            ? 'Make a deck public so others can find and study it.'
            : 'Private decks are only visible to you.'
        }
        className="py-16"
      />
    )
  }

  return (
    <AnimatePresence mode="popLayout">
      {viewMode === 'grid' ? (
        <motion.div
          key="grid"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {decks.map((deck, i) => (
            <motion.div
              key={deck.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: i * 0.05 }}
            >
              <DeckCard deck={deck} />
            </motion.div>
          ))}
        </motion.div>
      ) : (
        <motion.div
          key="list"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="space-y-2"
        >
          {decks.map((deck, i) => (
            <motion.div
              key={deck.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.22, delay: i * 0.04 }}
            >
              <DeckListRow deck={deck} />
            </motion.div>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function Counter({ n }: { n: number }) {
  return (
    <span className="ml-1 rounded-full bg-slate-200 px-1.5 py-0.5 text-xs font-semibold text-slate-500">
      {n}
    </span>
  )
}
