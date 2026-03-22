export type DifficultyLevel = 'easy' | 'medium' | 'hard'
export type MasteryLevel = 0 | 1 | 2 | 3 | 4 | 5  // 0=new, 5=mastered

export interface Flashcard {
  id: string
  deckId: string
  front: string
  back: string
  hint?: string
  imageUrl?: string
  audioUrl?: string
  difficulty: DifficultyLevel
  masteryLevel: MasteryLevel
  nextReviewAt: string    // ISO date
  createdAt: string
  position: number        // ordering within deck
}
