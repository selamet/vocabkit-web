import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RotateCcw, CheckSquare, Shuffle, PenLine } from 'lucide-react'
import PageSection from '@/components/layout/PageSection'

const MODES = [
  {
    id: 'flashcards',
    label: 'Flashcards',
    icon: RotateCcw,
    color: 'text-indigo-600',
    bg: 'bg-indigo-50 border-indigo-200',
    activeBg: 'bg-indigo-600',
    desc: 'Flip through cards at your own pace. Rate each one to drive spaced repetition.',
    preview: <FlashcardPreview />,
  },
  {
    id: 'quiz',
    label: 'Quiz',
    icon: CheckSquare,
    color: 'text-violet-600',
    bg: 'bg-violet-50 border-violet-200',
    activeBg: 'bg-violet-600',
    desc: 'Test yourself with multiple-choice questions. Instant feedback on every answer.',
    preview: <QuizPreview />,
  },
  {
    id: 'match',
    label: 'Match',
    icon: Shuffle,
    color: 'text-emerald-600',
    bg: 'bg-emerald-50 border-emerald-200',
    activeBg: 'bg-emerald-600',
    desc: 'Race against the clock to pair terms with their definitions.',
    preview: <MatchPreview />,
  },
  {
    id: 'write',
    label: 'Write',
    icon: PenLine,
    color: 'text-amber-600',
    bg: 'bg-amber-50 border-amber-200',
    activeBg: 'bg-amber-600',
    desc: 'Type the answer from memory. The hardest mode — and the most effective.',
    preview: <WritePreview />,
  },
]

export default function StudyModesSection() {
  const [active, setActive] = useState('flashcards')
  const current = MODES.find((m) => m.id === active)!

  return (
    <PageSection className="bg-slate-950 text-white">
      <div className="text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-indigo-400">Study Modes</p>
        <h2 className="mt-2 font-display text-4xl font-bold text-white">
          Four ways to master anything
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-slate-400">
          Different recall methods reinforce memory from every angle.
          Switch modes to keep your brain engaged.
        </p>
      </div>

      <div className="mt-12 flex flex-col gap-8 lg:flex-row lg:gap-12">
        {/* Mode selector */}
        <div className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:w-52 lg:shrink-0 lg:overflow-visible lg:pb-0">
          {MODES.map((mode) => (
            <button
              key={mode.id}
              onClick={() => setActive(mode.id)}
              className={`flex shrink-0 items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-medium transition-all duration-200 lg:w-full ${
                active === mode.id
                  ? `${mode.activeBg} text-white shadow-lg`
                  : 'border border-slate-700 text-slate-400 hover:border-slate-500 hover:text-white'
              }`}
            >
              <mode.icon size={17} />
              {mode.label}
            </button>
          ))}
        </div>

        {/* Preview panel */}
        <div className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="rounded-3xl border border-slate-800 bg-slate-900 p-6 sm:p-8"
            >
              <p className="mb-6 text-slate-400">{current.desc}</p>
              {current.preview}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </PageSection>
  )
}

/* ── Mode previews ─────────────────────────────────────────────── */

function FlashcardPreview() {
  const [flipped, setFlipped] = useState(false)
  return (
    <div className="flex flex-col items-center gap-4">
      <div
        className="relative h-36 w-full max-w-sm cursor-pointer"
        style={{ perspective: '1000px' }}
        onClick={() => setFlipped((v) => !v)}
      >
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.45, type: 'spring', stiffness: 200, damping: 25 }}
          style={{ transformStyle: 'preserve-3d' }}
          className="relative h-full w-full"
        >
          {/* Front */}
          <div
            style={{ backfaceVisibility: 'hidden' }}
            className="absolute inset-0 flex items-center justify-center rounded-2xl bg-white"
          >
            <p className="text-2xl font-bold text-slate-900">食べる</p>
          </div>
          {/* Back */}
          <div
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
            className="absolute inset-0 flex items-center justify-center rounded-2xl bg-indigo-600"
          >
            <p className="text-xl font-semibold text-white">to eat (taberu)</p>
          </div>
        </motion.div>
      </div>
      <p className="text-xs text-slate-500">Click the card to flip</p>
      <div className="flex gap-2">
        {(['again', 'hard', 'good', 'easy'] as const).map((r) => (
          <button
            key={r}
            className={`rounded-xl px-3 py-1.5 text-xs font-semibold capitalize transition-colors ${
              r === 'again' ? 'bg-rose-900/40 text-rose-400 hover:bg-rose-900/60'
              : r === 'hard' ? 'bg-amber-900/40 text-amber-400 hover:bg-amber-900/60'
              : r === 'good' ? 'bg-sky-900/40 text-sky-400 hover:bg-sky-900/60'
              : 'bg-emerald-900/40 text-emerald-400 hover:bg-emerald-900/60'
            }`}
          >
            {r}
          </button>
        ))}
      </div>
    </div>
  )
}

function QuizPreview() {
  const [selected, setSelected] = useState<number | null>(null)
  const correct = 1
  const options = ['to go', 'to eat', 'to sleep', 'to run']
  return (
    <div className="space-y-3 max-w-sm">
      <p className="text-base font-semibold text-white">What does <span className="text-indigo-400">食べる</span> mean?</p>
      {options.map((opt, i) => (
        <button
          key={i}
          onClick={() => setSelected(i)}
          className={`w-full rounded-xl px-4 py-2.5 text-left text-sm font-medium transition-all ${
            selected === null
              ? 'border border-slate-700 text-slate-300 hover:border-indigo-500 hover:text-white'
              : i === correct
              ? 'border border-emerald-500 bg-emerald-900/30 text-emerald-400'
              : selected === i
              ? 'border border-rose-500 bg-rose-900/30 text-rose-400'
              : 'border border-slate-800 text-slate-600'
          }`}
        >
          {opt}
        </button>
      ))}
    </div>
  )
}

function MatchPreview() {
  const pairs = [
    { term: '食べる', def: 'to eat',    matched: true },
    { term: '行く',   def: 'to go',    matched: false },
    { term: '見る',   def: 'to see',   matched: true },
  ]
  return (
    <div className="grid grid-cols-2 gap-2 max-w-sm">
      {pairs.map((p) => (
        <>
          <div key={`t-${p.term}`} className={`rounded-xl border px-3 py-2.5 text-sm font-semibold text-center transition-all ${p.matched ? 'border-emerald-500 bg-emerald-900/20 text-emerald-400 opacity-60' : 'border-slate-700 text-white'}`}>{p.term}</div>
          <div key={`d-${p.def}`}  className={`rounded-xl border px-3 py-2.5 text-sm text-center transition-all ${p.matched ? 'border-emerald-500 bg-emerald-900/20 text-emerald-400 opacity-60' : 'border-slate-700 text-slate-300'}`}>{p.def}</div>
        </>
      ))}
    </div>
  )
}

function WritePreview() {
  return (
    <div className="space-y-3 max-w-sm">
      <p className="text-sm text-slate-400">Translate to English:</p>
      <p className="text-2xl font-bold text-white">食べる</p>
      <div className="flex gap-2">
        <input
          className="flex-1 rounded-xl border border-slate-700 bg-slate-800 px-4 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-indigo-500 focus:outline-none"
          placeholder="Type your answer..."
          defaultValue="to eat"
        />
        <button className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors">
          Check
        </button>
      </div>
      <p className="flex items-center gap-1.5 text-sm font-medium text-emerald-400">
        ✓ Correct! Well done.
      </p>
    </div>
  )
}
