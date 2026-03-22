/**
 * Card service — all methods are async and mock-backed.
 * TODO(backend): replace mock imports with real API calls.
 */
import type { Flashcard, ReviewRating } from '@/types'
import { MOCK_CARDS, getCardsByDeckId } from '@/mock'
import { delay, ApiError } from './http'

export const cardService = {
  async getByDeckId(deckId: string): Promise<Flashcard[]> {
    await delay(300)
    return getCardsByDeckId(deckId)
  },

  async getById(id: string): Promise<Flashcard> {
    await delay(200)
    const card = MOCK_CARDS.find((c) => c.id === id)
    if (!card) throw new ApiError(404, `Card ${id} not found`)
    return card
  },

  async create(payload: Omit<Flashcard, 'id' | 'createdAt' | 'masteryLevel' | 'nextReviewAt'>): Promise<Flashcard> {
    await delay(400)
    // TODO(backend): POST /decks/:deckId/cards
    const newCard: Flashcard = {
      ...payload,
      id: `card-${Date.now()}`,
      masteryLevel: 0,
      nextReviewAt: new Date().toISOString(),
      createdAt: new Date().toISOString(),
    }
    return newCard
  },

  async update(id: string, patch: Partial<Flashcard>): Promise<Flashcard> {
    await delay(300)
    const card = MOCK_CARDS.find((c) => c.id === id)
    if (!card) throw new ApiError(404, `Card ${id} not found`)
    // TODO(backend): PATCH /cards/:id
    return { ...card, ...patch }
  },

  async delete(id: string): Promise<void> {
    await delay(300)
    const exists = MOCK_CARDS.some((c) => c.id === id)
    if (!exists) throw new ApiError(404, `Card ${id} not found`)
    // TODO(backend): DELETE /cards/:id
  },

  /**
   * Records a spaced-repetition review rating for a card.
   * Returns the updated nextReviewAt date computed from the rating.
   * TODO(backend): POST /cards/:id/review — implement SM-2 on the server.
   */
  async submitReview(_cardId: string, rating: ReviewRating): Promise<{ nextReviewAt: string }> {
    await delay(150)
    const intervalDays: Record<ReviewRating, number> = {
      again: 0,
      hard:  1,
      good:  3,
      easy:  7,
    }
    const days = intervalDays[rating]
    const next = new Date()
    next.setDate(next.getDate() + days)
    return { nextReviewAt: next.toISOString() }
  },
}
