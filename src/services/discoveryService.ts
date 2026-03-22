/**
 * Discovery & search service — all methods are async and mock-backed.
 * TODO(backend): replace mock imports with real API calls (GET /decks?q=&category=&language=).
 */
import type { Deck, Category } from '@/types'
import { MOCK_DECKS, MOCK_CATEGORIES } from '@/mock'
import { delay } from './http'

export interface SearchFilters {
  query?: string
  categoryId?: string
  language?: string
  sortBy?: 'popular' | 'newest' | 'rating'
}

export const discoveryService = {
  async getCategories(): Promise<Category[]> {
    await delay(250)
    return MOCK_CATEGORIES
  },

  async search(filters: SearchFilters = {}): Promise<Deck[]> {
    await delay(450)

    let results = MOCK_DECKS.filter((d) => d.visibility === 'public')

    if (filters.query) {
      const q = filters.query.toLowerCase()
      results = results.filter(
        (d) =>
          d.title.toLowerCase().includes(q) ||
          d.description.toLowerCase().includes(q) ||
          d.tags.some((t) => t.toLowerCase().includes(q)),
      )
    }

    if (filters.categoryId) {
      results = results.filter((d) => d.categoryId === filters.categoryId)
    }

    if (filters.language) {
      results = results.filter(
        (d) =>
          d.language.toLowerCase() === filters.language!.toLowerCase() ||
          d.targetLanguage?.toLowerCase() === filters.language!.toLowerCase(),
      )
    }

    switch (filters.sortBy) {
      case 'popular': results.sort((a, b) => b.studyCount - a.studyCount); break
      case 'newest':  results.sort((a, b) => b.createdAt.localeCompare(a.createdAt)); break
      case 'rating':  results.sort((a, b) => b.rating - a.rating); break
      default:        results.sort((a, b) => b.studyCount - a.studyCount)
    }

    return results
  },

  async getLanguages(): Promise<string[]> {
    await delay(200)
    const langs = new Set<string>()
    MOCK_DECKS.forEach((d) => {
      if (d.visibility === 'public') {
        langs.add(d.language)
        if (d.targetLanguage) langs.add(d.targetLanguage)
      }
    })
    return Array.from(langs).sort()
  },
}
