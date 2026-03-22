/**
 * Study service — all methods are async and mock-backed.
 * TODO(backend): replace mock imports with real API calls.
 */
import type { StudySession, StudyMode, CardResult } from '@/types'
import { MOCK_STUDY_SESSIONS, RECENT_SESSIONS } from '@/mock'
import { delay, ApiError } from './http'

export interface StartSessionPayload {
  deckId: string
  deckTitle: string
  mode: StudyMode
}

export interface CompleteSessionPayload {
  deckId: string
  deckTitle: string
  mode: StudyMode
  correctCount: number
  wrongCount: number
  skippedCount: number
  duration: number
  cardResults: CardResult[]
}

export const studyService = {
  async getSessions(): Promise<StudySession[]> {
    await delay(350)
    return MOCK_STUDY_SESSIONS
  },

  async getRecentSessions(limit = 3): Promise<StudySession[]> {
    await delay(300)
    return RECENT_SESSIONS.slice(0, limit)
  },

  async getSessionById(id: string): Promise<StudySession> {
    await delay(250)
    const session = MOCK_STUDY_SESSIONS.find((s) => s.id === id)
    if (!session) throw new ApiError(404, `Session ${id} not found`)
    return session
  },

  async getSessionsByDeckId(deckId: string): Promise<StudySession[]> {
    await delay(300)
    return MOCK_STUDY_SESSIONS.filter((s) => s.deckId === deckId)
  },

  /**
   * Records a completed study session and returns it with XP calculated.
   * TODO(backend): POST /study-sessions
   */
  async completeSession(payload: CompleteSessionPayload): Promise<StudySession> {
    await delay(500)
    const accuracy = payload.correctCount / Math.max(1, payload.correctCount + payload.wrongCount)
    const baseXp = payload.correctCount * 5
    const accuracyBonus = accuracy >= 0.9 ? 50 : accuracy >= 0.7 ? 20 : 0
    const xpEarned = baseXp + accuracyBonus

    const session: StudySession = {
      id: `session-${Date.now()}`,
      ...payload,
      xpEarned,
      completedAt: new Date().toISOString(),
    }
    return session
  },
}
