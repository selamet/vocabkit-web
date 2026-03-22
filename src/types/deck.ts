export type DeckVisibility = 'public' | 'private' | 'unlisted'

export interface DeckProgress {
  learned: number       // cards at mastery >= 4
  reviewing: number     // cards in review cycle
  notStarted: number    // untouched cards
  total: number
  percentage: number    // 0–100
}

export interface Deck {
  id: string
  title: string
  description: string
  categoryId: string
  tags: string[]
  language: string        // primary language of content
  targetLanguage?: string // for translation decks
  authorId: string
  authorName: string
  authorAvatar: string
  cardCount: number
  visibility: DeckVisibility
  coverColor: string      // tailwind gradient class or hex
  emoji: string           // deck icon
  createdAt: string
  updatedAt: string
  progress: DeckProgress
  studyCount: number      // total study sessions
  rating: number          // 0–5
  ratingCount: number
  isFavorited: boolean
  isOwned: boolean
}
