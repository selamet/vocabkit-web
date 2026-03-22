/**
 * Deck service — all methods are async and mock-backed.
 * TODO(backend): replace mock imports with real API calls.
 */
import type { Deck } from '@/types'
import { MOCK_DECKS, MY_DECKS } from '@/mock'
import { delay, ApiError } from './http'

export const deckService = {
  async getAll(): Promise<Deck[]> {
    await delay(400)
    return MOCK_DECKS
  },

  async getById(id: string): Promise<Deck> {
    await delay(300)
    const deck = MOCK_DECKS.find((d) => d.id === id)
    if (!deck) throw new ApiError(404, `Deck ${id} not found`)
    return deck
  },

  async getMyDecks(): Promise<Deck[]> {
    await delay(350)
    return MY_DECKS
  },

  async getPublicDecks(): Promise<Deck[]> {
    await delay(400)
    return MOCK_DECKS.filter((d) => d.visibility === 'public')
  },

  async getFeatured(): Promise<Deck[]> {
    await delay(300)
    return MOCK_DECKS
      .filter((d) => d.visibility === 'public')
      .sort((a, b) => b.studyCount - a.studyCount)
      .slice(0, 4)
  },

  async create(payload: Omit<Deck, 'id' | 'createdAt' | 'updatedAt' | 'progress' | 'studyCount' | 'rating' | 'ratingCount'>): Promise<Deck> {
    await delay(600)
    // TODO(backend): POST /decks
    const newDeck: Deck = {
      ...payload,
      id: `deck-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      progress: { learned: 0, reviewing: 0, notStarted: 0, total: 0, percentage: 0 },
      studyCount: 0,
      rating: 0,
      ratingCount: 0,
    }
    return newDeck
  },

  async update(id: string, patch: Partial<Deck>): Promise<Deck> {
    await delay(500)
    const deck = MOCK_DECKS.find((d) => d.id === id)
    if (!deck) throw new ApiError(404, `Deck ${id} not found`)
    // TODO(backend): PATCH /decks/:id
    return { ...deck, ...patch, updatedAt: new Date().toISOString() }
  },

  async delete(id: string): Promise<void> {
    await delay(400)
    const exists = MOCK_DECKS.some((d) => d.id === id)
    if (!exists) throw new ApiError(404, `Deck ${id} not found`)
    // TODO(backend): DELETE /decks/:id
  },

  async toggleFavorite(id: string): Promise<{ isFavorited: boolean }> {
    await delay(200)
    const deck = MOCK_DECKS.find((d) => d.id === id)
    if (!deck) throw new ApiError(404, `Deck ${id} not found`)
    // TODO(backend): POST /decks/:id/favorite
    return { isFavorited: !deck.isFavorited }
  },
}
