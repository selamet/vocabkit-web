/**
 * User service — all methods are async and mock-backed.
 * TODO(backend): replace mock imports with real API calls.
 */
import type { User } from '@/types'
import { MOCK_CURRENT_USER, MOCK_USERS } from '@/mock'
import { delay, ApiError } from './http'

export const userService = {
  async getMe(): Promise<User> {
    await delay(300)
    return MOCK_CURRENT_USER
  },

  async getUserById(id: string): Promise<User> {
    await delay(300)
    const user = MOCK_USERS.find((u) => u.id === id)
    if (!user) throw new ApiError(404, `User ${id} not found`)
    return user
  },

  async updateProfile(id: string, patch: Partial<Pick<User, 'name' | 'bio' | 'avatar'>>): Promise<User> {
    await delay(500)
    const user = MOCK_USERS.find((u) => u.id === id)
    if (!user) throw new ApiError(404, `User ${id} not found`)
    // TODO(backend): PATCH /users/:id
    return { ...user, ...patch }
  },
}
