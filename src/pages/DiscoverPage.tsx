import { useState, useEffect } from 'react'
import { usePageTitle } from '@/hooks/usePageTitle'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, SlidersHorizontal, X, Compass } from 'lucide-react'
import { discoveryService } from '@/services/discoveryService'
import type { Deck } from '@/types'
import type { SearchFilters } from '@/services/discoveryService'
import { useDebounce } from '@/hooks/useDebounce'
import { useAsync } from '@/hooks/useAsync'
import Input from '@/components/ui/Input'
import DeckCard from '@/components/common/DeckCard'
import EmptyState from '@/components/ui/EmptyState'
import { SkeletonCard } from '@/components/ui/LoadingState'
import { cn } from '@/utils/cn'

type SortOption = 'popular' | 'newest' | 'rating'

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'popular', label: 'Most popular' },
  { value: 'newest',  label: 'Newest' },
  { value: 'rating',  label: 'Top rated' },
]

export default function DiscoverPage() {
  usePageTitle('Discover')
  const [query,      setQuery]      = useState('')
  const [categoryId, setCategoryId] = useState<string>('')
  const [language,   setLanguage]   = useState<string>('')
  const [sortBy,     setSortBy]     = useState<SortOption>('popular')
  const [showFilter, setShowFilter] = useState(false)
  const [results,    setResults]    = useState<Deck[]>([])
  const [searching,  setSearching]  = useState(false)

  const debouncedQuery = useDebounce(query)

  const { data: categories } = useAsync(() => discoveryService.getCategories())
  const { data: languages }  = useAsync(() => discoveryService.getLanguages())

  const hasFilters = !!categoryId || !!language || sortBy !== 'popular'

  function clearFilters() {
    setCategoryId('')
    setLanguage('')
    setSortBy('popular')
  }

  useEffect(() => {
    let cancelled = false
    setSearching(true)

    const filters: SearchFilters = {
      query:      debouncedQuery || undefined,
      categoryId: categoryId     || undefined,
      language:   language       || undefined,
      sortBy,
    }

    discoveryService.search(filters).then((data) => {
      if (!cancelled) {
        setResults(data)
        setSearching(false)
      }
    })

    return () => { cancelled = true }
  }, [debouncedQuery, categoryId, language, sortBy])

  return (
    <div>
      {/* Page header */}
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold text-slate-900">Discover</h1>
        <p className="mt-1 text-sm text-slate-500">
          Explore thousands of decks created by learners worldwide
        </p>
      </div>

      {/* Search + filter bar */}
      <div className="mb-5 flex gap-3">
        <div className="flex-1">
          <Input
            placeholder="Search decks, topics, languages…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            leftIcon={<Search size={16} />}
            rightIcon={
              query ? (
                <button onClick={() => setQuery('')} className="text-slate-400 hover:text-slate-600">
                  <X size={14} />
                </button>
              ) : null
            }
          />
        </div>
        <button
          onClick={() => setShowFilter((v) => !v)}
          className={cn(
            'flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors',
            showFilter || hasFilters
              ? 'border-indigo-300 bg-indigo-50 text-indigo-700'
              : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300',
          )}
        >
          <SlidersHorizontal size={15} />
          <span className="hidden sm:inline">Filters</span>
          {hasFilters && (
            <span className="flex size-5 items-center justify-center rounded-full bg-indigo-600 text-xs text-white">
              {[categoryId, language, sortBy !== 'popular' ? '1' : ''].filter(Boolean).length}
            </span>
          )}
        </button>
      </div>

      {/* Filter panel */}
      <AnimatePresence>
        {showFilter && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="mb-5 overflow-hidden"
          >
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-slate-700">Filters</p>
                {hasFilters && (
                  <button
                    onClick={clearFilters}
                    className="text-xs font-medium text-rose-500 hover:text-rose-700"
                  >
                    Clear all
                  </button>
                )}
              </div>

              {/* Sort */}
              <div>
                <p className="mb-2 text-xs font-medium text-slate-500">Sort by</p>
                <div className="flex flex-wrap gap-2">
                  {SORT_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => setSortBy(opt.value)}
                      className={cn(
                        'rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors',
                        sortBy === opt.value
                          ? 'bg-indigo-600 text-white'
                          : 'border border-slate-200 text-slate-600 hover:border-indigo-300 hover:text-indigo-600',
                      )}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Language */}
              {languages && languages.length > 0 && (
                <div>
                  <p className="mb-2 text-xs font-medium text-slate-500">Language</p>
                  <div className="flex flex-wrap gap-2">
                    {languages.map((lang) => (
                      <button
                        key={lang}
                        onClick={() => setLanguage(language === lang ? '' : lang)}
                        className={cn(
                          'rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors',
                          language === lang
                            ? 'bg-indigo-600 text-white'
                            : 'border border-slate-200 text-slate-600 hover:border-indigo-300 hover:text-indigo-600',
                        )}
                      >
                        {lang}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Category chips */}
      {categories && (
        <div className="mb-6 flex gap-2 overflow-x-auto pb-1">
          <CategoryChip
            label="All"
            icon="✨"
            active={!categoryId}
            onClick={() => setCategoryId('')}
          />
          {categories.map((cat) => (
            <CategoryChip
              key={cat.id}
              label={cat.name}
              icon={cat.icon}
              active={categoryId === cat.id}
              onClick={() => setCategoryId(categoryId === cat.id ? '' : cat.id)}
              count={cat.deckCount}
            />
          ))}
        </div>
      )}

      {/* Results header */}
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm text-slate-500">
          {searching ? (
            'Searching…'
          ) : (
            <><span className="font-semibold text-slate-800">{results.length}</span> decks found</>
          )}
        </p>
        {(query || hasFilters) && !searching && (
          <button
            onClick={() => { setQuery(''); clearFilters() }}
            className="flex items-center gap-1 text-xs font-medium text-slate-400 hover:text-slate-600"
          >
            <X size={12} /> Clear search
          </button>
        )}
      </div>

      {/* Results grid */}
      {searching ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : results.length === 0 ? (
        <EmptyState
          icon={<Compass size={26} />}
          title="No decks found"
          description={
            query
              ? `No results for "${query}". Try a different search term.`
              : 'No decks match the selected filters.'
          }
          action={
            query || hasFilters
              ? { label: 'Clear filters', onClick: () => { setQuery(''); clearFilters() } }
              : undefined
          }
          className="py-20"
        />
      ) : (
        <motion.div
          layout
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {results.map((deck, i) => (
              <motion.div
                key={deck.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25, delay: i < 6 ? i * 0.05 : 0 }}
              >
                <DeckCard deck={deck} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  )
}

/* ── Category chip ───────────────────────────────────────────────── */
interface CategoryChipProps {
  label: string
  icon: string
  active: boolean
  onClick: () => void
  count?: number
}

function CategoryChip({ label, icon, active, onClick, count }: CategoryChipProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-all',
        active
          ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-200'
          : 'border border-slate-200 bg-white text-slate-600 hover:border-indigo-200 hover:text-indigo-600',
      )}
    >
      <span>{icon}</span>
      {label}
      {count !== undefined && !active && (
        <span className="text-xs text-slate-400">{count}</span>
      )}
    </button>
  )
}
