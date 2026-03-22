export type UserLevel = 'beginner' | 'intermediate' | 'advanced' | 'expert' | 'master'

export interface User {
  id: string
  name: string
  email: string
  avatar: string
  bio?: string
  streak: number          // consecutive study days
  points: number          // total XP
  level: UserLevel
  levelProgress: number   // 0–100 progress toward next level
  badges: string[]        // achievement IDs
  joinedAt: string        // ISO date
  deckCount: number
  cardsLearned: number
}
