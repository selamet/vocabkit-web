export type StudyMode = 'flashcards' | 'quiz' | 'match' | 'write'
export type ReviewRating = 'again' | 'hard' | 'good' | 'easy'

export interface StudySession {
  id: string
  deckId: string
  deckTitle: string
  mode: StudyMode
  correctCount: number
  wrongCount: number
  skippedCount: number
  duration: number        // seconds
  xpEarned: number
  completedAt: string     // ISO date
  cardResults: CardResult[]
}

export interface CardResult {
  cardId: string
  rating: ReviewRating
  timeSpent: number       // seconds
}
