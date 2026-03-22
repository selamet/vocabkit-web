import { create } from 'zustand'
import type { User } from '@/types'
import { MOCK_CURRENT_USER } from '@/mock'

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  signIn: (email: string, password: string) => Promise<void>
  signOut: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  // Mock: start as authenticated so app pages are accessible during dev
  user: MOCK_CURRENT_USER,
  isAuthenticated: true,
  isLoading: false,

  signIn: async (_email: string, _password: string) => {
    set({ isLoading: true })
    await new Promise((r) => setTimeout(r, 600))
    // TODO(backend): POST /auth/sign-in
    set({ user: MOCK_CURRENT_USER, isAuthenticated: true, isLoading: false })
  },

  signOut: () => {
    // TODO(backend): POST /auth/sign-out
    set({ user: null, isAuthenticated: false })
  },
}))
