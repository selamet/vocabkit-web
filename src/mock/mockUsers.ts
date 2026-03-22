import type { User } from '@/types'

export const MOCK_CURRENT_USER: User = {
  id: 'user-1',
  name: 'Alex Rivera',
  email: 'alex@vocabkit.app',
  avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Alex',
  bio: 'Language enthusiast • Studying Japanese & Spanish',
  streak: 14,
  points: 3240,
  level: 'intermediate',
  levelProgress: 68,
  badges: ['first-deck', 'week-streak', 'speed-learner', 'night-owl'],
  joinedAt: '2025-09-01T00:00:00Z',
  deckCount: 8,
  cardsLearned: 312,
}

export const MOCK_USERS: User[] = [
  MOCK_CURRENT_USER,
  {
    id: 'user-2',
    name: 'Priya Sharma',
    email: 'priya@vocabkit.app',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Priya',
    streak: 31,
    points: 7890,
    level: 'advanced',
    levelProgress: 45,
    badges: ['first-deck', 'month-streak', 'deck-master', 'top-creator'],
    joinedAt: '2025-06-15T00:00:00Z',
    deckCount: 24,
    cardsLearned: 1540,
  },
  {
    id: 'user-3',
    name: 'Jonas Weber',
    email: 'jonas@vocabkit.app',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Jonas',
    streak: 7,
    points: 1120,
    level: 'beginner',
    levelProgress: 82,
    badges: ['first-deck', 'week-streak'],
    joinedAt: '2026-01-10T00:00:00Z',
    deckCount: 3,
    cardsLearned: 87,
  },
]
