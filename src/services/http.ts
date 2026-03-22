/**
 * HTTP client utilities.
 *
 * Mock phase: delay() simulates network latency.
 * Real API phase: replace each service's mock calls with the typed
 * fetch helpers below, pointing at VITE_API_URL.
 *
 * Example swap:
 *   // Before (mock)
 *   await delay(400)
 *   return MOCK_DECKS
 *
 *   // After (real API)
 *   return http.get<Deck[]>('/decks')
 */

/** Base URL — set VITE_API_URL in .env.local for real API */
export const BASE_URL = import.meta.env.VITE_API_URL ?? ''

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

/** Simulates network latency during mock development. */
export function delay(ms = 400): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

/** Generic fetch wrapper used in real-API mode. */
async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json', ...init?.headers },
    credentials: 'include',
    ...init,
  })
  if (!res.ok) {
    const msg = await res.text().catch(() => res.statusText)
    throw new ApiError(res.status, msg)
  }
  return res.json() as Promise<T>
}

export const http = {
  get:    <T>(path: string)                       => request<T>(path),
  post:   <T>(path: string, body: unknown)        => request<T>(path, { method: 'POST',   body: JSON.stringify(body) }),
  patch:  <T>(path: string, body: unknown)        => request<T>(path, { method: 'PATCH',  body: JSON.stringify(body) }),
  put:    <T>(path: string, body: unknown)        => request<T>(path, { method: 'PUT',    body: JSON.stringify(body) }),
  delete: <T>(path: string)                       => request<T>(path, { method: 'DELETE' }),
}
