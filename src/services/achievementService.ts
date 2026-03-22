/**
 * Achievement service — all methods are async and mock-backed.
 * TODO(backend): replace mock imports with real API calls.
 */
import type { Achievement } from '@/types'
import { MOCK_ACHIEVEMENTS, UNLOCKED_ACHIEVEMENTS } from '@/mock'
import { delay } from './http'

export const achievementService = {
  async getAll(): Promise<Achievement[]> {
    await delay(300)
    return MOCK_ACHIEVEMENTS
  },

  async getUnlocked(): Promise<Achievement[]> {
    await delay(250)
    return UNLOCKED_ACHIEVEMENTS
  },

  async getById(id: string): Promise<Achievement | undefined> {
    await delay(200)
    return MOCK_ACHIEVEMENTS.find((a) => a.id === id)
  },
}
