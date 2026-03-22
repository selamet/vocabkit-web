import type { Flashcard } from '@/types'

// ── Deck 1: Japanese N5 (sample 12 cards) ──────────────────────────
const japaneseCards: Flashcard[] = [
  { id: 'c1-1',  deckId: 'deck-1', position: 1,  front: '食べる',   back: 'to eat (taberu)',        difficulty: 'easy',   masteryLevel: 5, nextReviewAt: '2026-04-10T00:00:00Z', createdAt: '2025-10-01T00:00:00Z' },
  { id: 'c1-2',  deckId: 'deck-1', position: 2,  front: '飲む',     back: 'to drink (nomu)',        difficulty: 'easy',   masteryLevel: 5, nextReviewAt: '2026-04-12T00:00:00Z', createdAt: '2025-10-01T00:00:00Z' },
  { id: 'c1-3',  deckId: 'deck-1', position: 3,  front: '見る',     back: 'to see / to watch (miru)', difficulty: 'easy', masteryLevel: 4, nextReviewAt: '2026-03-28T00:00:00Z', createdAt: '2025-10-01T00:00:00Z' },
  { id: 'c1-4',  deckId: 'deck-1', position: 4,  front: '行く',     back: 'to go (iku)',            difficulty: 'easy',   masteryLevel: 4, nextReviewAt: '2026-03-29T00:00:00Z', createdAt: '2025-10-01T00:00:00Z' },
  { id: 'c1-5',  deckId: 'deck-1', position: 5,  front: '来る',     back: 'to come (kuru)',         difficulty: 'medium', masteryLevel: 3, nextReviewAt: '2026-03-25T00:00:00Z', createdAt: '2025-10-01T00:00:00Z' },
  { id: 'c1-6',  deckId: 'deck-1', position: 6,  front: '話す',     back: 'to speak (hanasu)',      difficulty: 'medium', masteryLevel: 3, nextReviewAt: '2026-03-25T00:00:00Z', createdAt: '2025-10-01T00:00:00Z' },
  { id: 'c1-7',  deckId: 'deck-1', position: 7,  front: '書く',     back: 'to write (kaku)',        difficulty: 'medium', masteryLevel: 2, nextReviewAt: '2026-03-23T00:00:00Z', createdAt: '2025-10-01T00:00:00Z' },
  { id: 'c1-8',  deckId: 'deck-1', position: 8,  front: '読む',     back: 'to read (yomu)',         difficulty: 'medium', masteryLevel: 2, nextReviewAt: '2026-03-23T00:00:00Z', createdAt: '2025-10-01T00:00:00Z' },
  { id: 'c1-9',  deckId: 'deck-1', position: 9,  front: '聞く',     back: 'to listen / to ask (kiku)', difficulty: 'hard', masteryLevel: 1, nextReviewAt: '2026-03-22T00:00:00Z', createdAt: '2025-10-01T00:00:00Z' },
  { id: 'c1-10', deckId: 'deck-1', position: 10, front: '分かる',   back: 'to understand (wakaru)', difficulty: 'hard',   masteryLevel: 1, nextReviewAt: '2026-03-22T00:00:00Z', createdAt: '2025-10-01T00:00:00Z' },
  { id: 'c1-11', deckId: 'deck-1', position: 11, front: '難しい',   back: 'difficult (muzukashii)',  difficulty: 'hard',   masteryLevel: 0, nextReviewAt: '2026-03-22T00:00:00Z', createdAt: '2025-10-01T00:00:00Z' },
  { id: 'c1-12', deckId: 'deck-1', position: 12, front: '面白い',   back: 'interesting (omoshiroi)', difficulty: 'medium', masteryLevel: 0, nextReviewAt: '2026-03-22T00:00:00Z', createdAt: '2025-10-01T00:00:00Z' },
]

// ── Deck 4: React & TypeScript (sample 10 cards) ───────────────────
const reactCards: Flashcard[] = [
  { id: 'c4-1',  deckId: 'deck-4', position: 1,  front: 'What is a React hook?',             back: 'A function that lets you use state and lifecycle features in function components. Must follow the rules of hooks (top-level only, React functions only).', difficulty: 'easy',   masteryLevel: 5, nextReviewAt: '2026-04-15T00:00:00Z', createdAt: '2025-12-01T00:00:00Z' },
  { id: 'c4-2',  deckId: 'deck-4', position: 2,  front: 'useCallback vs useMemo',             back: 'useCallback memoizes a function reference. useMemo memoizes the result of a computation. Use when referential equality matters for child re-renders.', difficulty: 'medium', masteryLevel: 4, nextReviewAt: '2026-04-01T00:00:00Z', createdAt: '2025-12-01T00:00:00Z' },
  { id: 'c4-3',  deckId: 'deck-4', position: 3,  front: 'What is the TypeScript `unknown` type?', back: 'A type-safe alternative to `any`. You must narrow the type before performing operations on it. Prefer over `any` when type is genuinely unknown.', difficulty: 'medium', masteryLevel: 4, nextReviewAt: '2026-04-02T00:00:00Z', createdAt: '2025-12-01T00:00:00Z' },
  { id: 'c4-4',  deckId: 'deck-4', position: 4,  front: 'Explain React reconciliation',       back: 'The algorithm React uses to diff the virtual DOM tree and determine the minimal set of DOM updates. Uses keys to identify list items across renders.', difficulty: 'hard',   masteryLevel: 3, nextReviewAt: '2026-03-28T00:00:00Z', createdAt: '2025-12-01T00:00:00Z' },
  { id: 'c4-5',  deckId: 'deck-4', position: 5,  front: 'What is a discriminated union?',     back: 'A TypeScript pattern where a shared literal property (discriminant) narrows a union type. E.g. `type Shape = { kind: "circle"; r: number } | { kind: "square"; side: number }`.', difficulty: 'hard', masteryLevel: 3, nextReviewAt: '2026-03-27T00:00:00Z', createdAt: '2025-12-01T00:00:00Z' },
  { id: 'c4-6',  deckId: 'deck-4', position: 6,  front: 'forwardRef purpose',                 back: 'Allows a parent component to pass a ref through a component to access a DOM node or child component instance. Required for wrapping native elements in custom components.', difficulty: 'medium', masteryLevel: 5, nextReviewAt: '2026-04-20T00:00:00Z', createdAt: '2025-12-01T00:00:00Z' },
  { id: 'c4-7',  deckId: 'deck-4', position: 7,  front: 'React.memo vs useMemo',              back: 'React.memo is a HOC that prevents re-renders of a component when props haven\'t changed. useMemo is a hook that memoizes an expensive computation value.', difficulty: 'medium', masteryLevel: 4, nextReviewAt: '2026-04-05T00:00:00Z', createdAt: '2025-12-01T00:00:00Z' },
  { id: 'c4-8',  deckId: 'deck-4', position: 8,  front: 'What is the Context API?',           back: 'Built-in React mechanism for sharing state across the component tree without prop drilling. Best for low-frequency updates; use Zustand/Redux for high-frequency state.', difficulty: 'easy', masteryLevel: 5, nextReviewAt: '2026-04-18T00:00:00Z', createdAt: '2025-12-01T00:00:00Z' },
  { id: 'c4-9',  deckId: 'deck-4', position: 9,  front: 'Explain TypeScript generics',        back: 'Parameterized types that allow writing reusable, type-safe code. E.g. `function identity<T>(arg: T): T`. Constraints narrow generic types: `<T extends object>`.', difficulty: 'hard', masteryLevel: 2, nextReviewAt: '2026-03-23T00:00:00Z', createdAt: '2025-12-01T00:00:00Z' },
  { id: 'c4-10', deckId: 'deck-4', position: 10, front: 'What is the `satisfies` operator?',  back: 'TypeScript 4.9+ operator that validates a value matches a type without widening the inferred type. Preserves literal types while ensuring correctness.', difficulty: 'hard', masteryLevel: 1, nextReviewAt: '2026-03-22T00:00:00Z', createdAt: '2025-12-01T00:00:00Z' },
]

// ── Deck 2: Spanish Verbs (sample 8 cards) ─────────────────────────
const spanishCards: Flashcard[] = [
  { id: 'c2-1', deckId: 'deck-2', position: 1, front: 'ser', back: 'to be (permanent) — soy, eres, es, somos, sois, son', difficulty: 'easy',   masteryLevel: 3, nextReviewAt: '2026-03-28T00:00:00Z', createdAt: '2025-08-20T00:00:00Z' },
  { id: 'c2-2', deckId: 'deck-2', position: 2, front: 'estar', back: 'to be (temporary/state) — estoy, estás, está, estamos, estáis, están', difficulty: 'easy', masteryLevel: 3, nextReviewAt: '2026-03-28T00:00:00Z', createdAt: '2025-08-20T00:00:00Z' },
  { id: 'c2-3', deckId: 'deck-2', position: 3, front: 'tener', back: 'to have — tengo, tienes, tiene, tenemos, tenéis, tienen', difficulty: 'medium', masteryLevel: 2, nextReviewAt: '2026-03-25T00:00:00Z', createdAt: '2025-08-20T00:00:00Z' },
  { id: 'c2-4', deckId: 'deck-2', position: 4, front: 'ir', back: 'to go — voy, vas, va, vamos, vais, van', difficulty: 'medium', masteryLevel: 2, nextReviewAt: '2026-03-25T00:00:00Z', createdAt: '2025-08-20T00:00:00Z' },
  { id: 'c2-5', deckId: 'deck-2', position: 5, front: 'hacer', back: 'to do / to make — hago, haces, hace, hacemos, hacéis, hacen', difficulty: 'medium', masteryLevel: 0, nextReviewAt: '2026-03-22T00:00:00Z', createdAt: '2025-08-20T00:00:00Z' },
  { id: 'c2-6', deckId: 'deck-2', position: 6, front: 'poder', back: 'can / to be able to — puedo, puedes, puede, podemos, podéis, pueden', difficulty: 'hard', masteryLevel: 0, nextReviewAt: '2026-03-22T00:00:00Z', createdAt: '2025-08-20T00:00:00Z' },
  { id: 'c2-7', deckId: 'deck-2', position: 7, front: 'querer', back: 'to want / to love — quiero, quieres, quiere, queremos, queréis, quieren', difficulty: 'hard', masteryLevel: 0, nextReviewAt: '2026-03-22T00:00:00Z', createdAt: '2025-08-20T00:00:00Z' },
  { id: 'c2-8', deckId: 'deck-2', position: 8, front: 'saber', back: 'to know (facts/skills) — sé, sabes, sabe, sabemos, sabéis, saben', difficulty: 'hard', masteryLevel: 0, nextReviewAt: '2026-03-22T00:00:00Z', createdAt: '2025-08-20T00:00:00Z' },
]

export const MOCK_CARDS: Flashcard[] = [
  ...japaneseCards,
  ...reactCards,
  ...spanishCards,
]

export function getCardsByDeckId(deckId: string): Flashcard[] {
  return MOCK_CARDS.filter((c) => c.deckId === deckId)
}
