import { useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence, Reorder } from 'framer-motion'
import {
  Plus, Trash2, GripVertical, Eye, EyeOff,
  ChevronDown, Save, ArrowLeft,
} from 'lucide-react'
import type { Deck, Flashcard } from '@/types'
import { ROUTES } from '@/constants/routes'
import { MOCK_CATEGORIES } from '@/mock'
import Input from '@/components/ui/Input'
import Textarea from '@/components/ui/Textarea'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import { cn } from '@/utils/cn'

const COVER_COLORS = [
  '#4f46e5', '#7c3aed', '#0891b2', '#059669',
  '#dc2626', '#ea580c', '#ca8a04', '#0f172a',
]
const EMOJIS = ['📚', '🌍', '🔬', '💻', '🏛️', '📐', '🩺', '🎖️', '📝', '🇯🇵', '🇪🇸', '🇫🇷', '⚛️', '∫', '🦴', '🧠']

interface CardDraft {
  id: string
  front: string
  back: string
  hint: string
}

interface DeckFormProps {
  initialDeck?: Partial<Deck>
  initialCards?: Flashcard[]
  mode: 'create' | 'edit'
}

function makeCard(): CardDraft {
  return { id: `draft-${Date.now()}-${Math.random()}`, front: '', back: '', hint: '' }
}

export default function DeckForm({ initialDeck, initialCards, mode }: DeckFormProps) {
  const navigate = useNavigate()
  const [saving, setSaving] = useState(false)
  const [previewOpen, setPreviewOpen] = useState(false)

  // Metadata
  const [title,       setTitle]       = useState(initialDeck?.title ?? '')
  const [description, setDescription] = useState(initialDeck?.description ?? '')
  const [categoryId,  setCategoryId]  = useState(initialDeck?.categoryId ?? '')
  const [language,    setLanguage]    = useState(initialDeck?.language ?? '')
  const [visibility,  setVisibility]  = useState<'public' | 'private'>(
    (initialDeck?.visibility as 'public' | 'private') ?? 'private',
  )
  const [coverColor,  setCoverColor]  = useState(initialDeck?.coverColor ?? COVER_COLORS[0])
  const [emoji,       setEmoji]       = useState(initialDeck?.emoji ?? '📚')

  // Tags
  const [tagInput, setTagInput] = useState('')
  const [tags, setTags] = useState<string[]>(initialDeck?.tags ?? [])

  // Cards
  const [cards, setCards] = useState<CardDraft[]>(
    initialCards?.length
      ? initialCards.map((c) => ({ id: c.id, front: c.front, back: c.back, hint: c.hint ?? '' }))
      : [makeCard()],
  )

  const addTag = useCallback(() => {
    const t = tagInput.trim().toLowerCase()
    if (t && !tags.includes(t)) setTags((prev) => [...prev, t])
    setTagInput('')
  }, [tagInput, tags])

  const removeTag = useCallback((tag: string) => {
    setTags((prev) => prev.filter((t) => t !== tag))
  }, [])

  const addCard = useCallback(() => {
    setCards((prev) => [...prev, makeCard()])
  }, [])

  const updateCard = useCallback((id: string, field: keyof CardDraft, value: string) => {
    setCards((prev) => prev.map((c) => c.id === id ? { ...c, [field]: value } : c))
  }, [])

  const removeCard = useCallback((id: string) => {
    setCards((prev) => prev.length > 1 ? prev.filter((c) => c.id !== id) : prev)
  }, [])

  async function handleSave() {
    if (!title.trim()) return
    setSaving(true)
    await new Promise((r) => setTimeout(r, 700))
    // TODO(backend): deckService.create / deckService.update
    setSaving(false)
    navigate(ROUTES.MY_DECKS)
  }

  const filledCards = cards.filter((c) => c.front.trim() || c.back.trim())

  return (
    <div className="mx-auto max-w-3xl">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="rounded-xl p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
          >
            <ArrowLeft size={18} />
          </button>
          <h1 className="font-display text-xl font-bold text-slate-900">
            {mode === 'create' ? 'New deck' : 'Edit deck'}
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setPreviewOpen((v) => !v)}
            className="hidden items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 hover:border-slate-300 transition-colors sm:flex"
          >
            {previewOpen ? <EyeOff size={14} /> : <Eye size={14} />}
            Preview
          </button>
          <Button onClick={handleSave} loading={saving} leftIcon={<Save size={14} />} size="sm">
            <span className="hidden sm:inline">{mode === 'create' ? 'Create deck' : 'Save changes'}</span>
            <span className="sm:hidden">Save</span>
          </Button>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {/* Left: metadata */}
        <div className="space-y-5 lg:col-span-1">
          {/* Cover picker */}
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200/60">
            <h2 className="mb-4 font-display text-sm font-semibold text-slate-700">Appearance</h2>

            {/* Preview tile */}
            <div
              className="mb-4 flex h-28 items-center justify-center rounded-2xl text-5xl"
              style={{ backgroundColor: coverColor + '20' }}
            >
              {emoji}
            </div>

            {/* Emoji picker */}
            <p className="mb-2 text-xs font-medium text-slate-500">Icon</p>
            <div className="flex flex-wrap gap-1.5">
              {EMOJIS.map((e) => (
                <button
                  key={e}
                  onClick={() => setEmoji(e)}
                  className={cn(
                    'rounded-lg p-1.5 text-lg transition-all hover:scale-110',
                    emoji === e ? 'bg-indigo-100 ring-2 ring-indigo-400' : 'hover:bg-slate-100',
                  )}
                >
                  {e}
                </button>
              ))}
            </div>

            {/* Color picker */}
            <p className="mb-2 mt-4 text-xs font-medium text-slate-500">Color</p>
            <div className="flex flex-wrap gap-2">
              {COVER_COLORS.map((c) => (
                <button
                  key={c}
                  onClick={() => setCoverColor(c)}
                  style={{ backgroundColor: c }}
                  className={cn(
                    'size-7 rounded-full transition-transform hover:scale-110',
                    coverColor === c && 'ring-2 ring-offset-2 ring-indigo-500',
                  )}
                />
              ))}
            </div>
          </div>

          {/* Settings */}
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200/60 space-y-4">
            <h2 className="font-display text-sm font-semibold text-slate-700">Settings</h2>

            {/* Visibility */}
            <div>
              <p className="mb-1.5 text-xs font-medium text-slate-500">Visibility</p>
              <div className="flex rounded-xl border border-slate-200 p-1">
                {(['private', 'public'] as const).map((v) => (
                  <button
                    key={v}
                    onClick={() => setVisibility(v)}
                    className={cn(
                      'flex-1 rounded-lg py-1.5 text-xs font-medium capitalize transition-colors',
                      visibility === v
                        ? 'bg-indigo-600 text-white'
                        : 'text-slate-500 hover:text-slate-700',
                    )}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>

            {/* Category */}
            <div>
              <p className="mb-1.5 text-xs font-medium text-slate-500">Category</p>
              <div className="relative">
                <select
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  className="w-full appearance-none rounded-xl border border-slate-200 bg-white px-3 py-2.5 pr-8 text-sm text-slate-700 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="">No category</option>
                  {MOCK_CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>{cat.icon} {cat.name}</option>
                  ))}
                </select>
                <ChevronDown size={14} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" />
              </div>
            </div>

            {/* Language */}
            <Input
              label="Language"
              placeholder="e.g. Japanese"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            />
          </div>
        </div>

        {/* Right: content */}
        <div className="space-y-5 lg:col-span-2">
          {/* Deck info */}
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200/60 space-y-4">
            <h2 className="font-display text-sm font-semibold text-slate-700">Deck info</h2>

            <Input
              label="Title"
              placeholder="e.g. Japanese N5 Vocabulary"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

            <Textarea
              label="Description"
              placeholder="What will learners find in this deck?"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
            />

            {/* Tags */}
            <div>
              <p className="mb-1.5 text-sm font-medium text-slate-700">Tags</p>
              <div className="flex gap-2">
                <input
                  placeholder="Add a tag and press Enter"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                  className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-sm placeholder:text-slate-400 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <Button size="sm" variant="secondary" onClick={addTag} type="button">Add</Button>
              </div>
              {tags.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {tags.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => removeTag(tag)}
                      className="flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-600 hover:bg-rose-50 hover:text-rose-500 transition-colors"
                    >
                      #{tag} ×
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Cards */}
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200/60">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-sm font-semibold text-slate-700">
                Cards
                <span className="ml-2 text-xs font-normal text-slate-400">
                  {filledCards.length} of {cards.length}
                </span>
              </h2>
              <Button size="sm" variant="secondary" leftIcon={<Plus size={13} />} onClick={addCard} type="button">
                Add card
              </Button>
            </div>

            <Reorder.Group values={cards} onReorder={setCards} className="space-y-3">
              <AnimatePresence initial={false}>
                {cards.map((card, i) => (
                  <Reorder.Item key={card.id} value={card}>
                    <CardEditor
                      card={card}
                      index={i}
                      onUpdate={updateCard}
                      onRemove={removeCard}
                      canRemove={cards.length > 1}
                    />
                  </Reorder.Item>
                ))}
              </AnimatePresence>
            </Reorder.Group>

            <button
              onClick={addCard}
              type="button"
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-slate-200 py-3 text-sm font-medium text-slate-400 hover:border-indigo-300 hover:text-indigo-500 transition-colors"
            >
              <Plus size={16} /> Add another card
            </button>
          </div>
        </div>
      </div>

      {/* Preview panel */}
      <AnimatePresence>
        {previewOpen && filledCards.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="mt-5 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200/60"
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-sm font-semibold text-slate-700">
                Preview — {filledCards.length} card{filledCards.length !== 1 ? 's' : ''}
              </h2>
              <Badge variant="primary" size="sm">{visibility}</Badge>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {filledCards.slice(0, 6).map((c) => (
                <div key={c.id} className="rounded-xl border border-slate-100 bg-slate-50 px-4 py-3">
                  <p className="text-sm font-semibold text-slate-800">{c.front || '—'}</p>
                  <p className="mt-1 text-sm text-slate-500">{c.back || '—'}</p>
                  {c.hint && <p className="mt-1 text-xs text-slate-400 italic">Hint: {c.hint}</p>}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/* ── Card editor row ─────────────────────────────────────────────── */
interface CardEditorProps {
  card: CardDraft
  index: number
  onUpdate: (id: string, field: keyof CardDraft, value: string) => void
  onRemove: (id: string) => void
  canRemove: boolean
}

function CardEditor({ card, index, onUpdate, onRemove, canRemove }: CardEditorProps) {
  const [showHint, setShowHint] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
      className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4"
    >
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <GripVertical size={16} className="cursor-grab text-slate-300 active:cursor-grabbing" />
          <span className="text-xs font-semibold text-slate-400">#{index + 1}</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setShowHint((v) => !v)}
            className="rounded-lg px-2 py-1 text-xs text-slate-400 hover:bg-slate-200 hover:text-slate-600 transition-colors"
          >
            {showHint ? 'Remove hint' : '+ Hint'}
          </button>
          {canRemove && (
            <button
              type="button"
              onClick={() => onRemove(card.id)}
              className="rounded-lg p-1 text-slate-400 hover:bg-rose-100 hover:text-rose-500 transition-colors"
            >
              <Trash2 size={14} />
            </button>
          )}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <textarea
          placeholder="Front — term / question"
          value={card.front}
          onChange={(e) => onUpdate(card.id, 'front', e.target.value)}
          rows={2}
          className="w-full resize-none rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm placeholder:text-slate-400 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <textarea
          placeholder="Back — definition / answer"
          value={card.back}
          onChange={(e) => onUpdate(card.id, 'back', e.target.value)}
          rows={2}
          className="w-full resize-none rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm placeholder:text-slate-400 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      <AnimatePresence>
        {showHint && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-2 overflow-hidden"
          >
            <input
              placeholder="Hint (optional)"
              value={card.hint}
              onChange={(e) => onUpdate(card.id, 'hint', e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm placeholder:text-slate-400 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
