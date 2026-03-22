# VocabKit

A flashcard learning app with spaced repetition, four adaptive study modes, XP progression, and streak tracking.

---

## Features

- **4 Study Modes** — Flashcard (3D flip), Quiz (multiple choice), Match (tile pairing), Write (free-text answer)
- **Spaced Repetition** — SM-2 card rating: Again / Hard / Good / Easy
- **XP & Leveling** — XP per correct answer, level progression, daily streak tracking
- **Achievements** — Bronze / Silver / Gold / Platinum badge system
- **Deck Discovery** — Community deck search with category, language, and sort filters
- **Deck Editor** — Drag-to-reorder cards, emoji & color picker, live preview
- **Profile Page** — Session history, study stats, earned achievements
- **Fully Responsive** — Mobile sidebar drawer, adaptive layouts across all breakpoints
- **Accessible** — `aria-*` attributes, keyboard navigation, focus-visible styles throughout

---

## Tech Stack

| Layer | Technology |
|---|---|
| UI Framework | React 19 + TypeScript |
| Build Tool | Vite 8 |
| Styling | Tailwind CSS v4 (`@theme` design token system) |
| Animation | Framer Motion v12 |
| State | Zustand v5 |
| Routing | React Router v7 |
| Icons | Lucide React |
| Utilities | clsx + tailwind-merge |
| Fonts | Outfit (display) + DM Sans (body) |

---

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Production build
npm run build

# Lint
npm run lint
```

---

## Project Structure

```
src/
├── components/
│   ├── common/          # DeckCard, StudyModeButton, MasteryRing, XpToast, StreakBadge
│   ├── layout/          # Sidebar, AppHeader, PublicHeader, PublicFooter
│   └── ui/              # Button, Input, Modal, Tabs, Badge, Progress, Card...
├── constants/           # routes.ts, theme.ts
├── hooks/               # useAsync, useDebounce, usePageTitle, useScrollToTop
├── layouts/             # PublicLayout, AuthLayout, AppLayout
├── mock/                # Development mock data (decks, cards, users...)
├── pages/
│   ├── auth/            # SignIn, SignUp, ForgotPassword
│   ├── dashboard/       # WelcomeSection, ContinueStudying, XpLevelCard...
│   ├── deck/            # DeckForm (create/edit), CreateDeckPage, EditDeckPage
│   ├── landing/         # Hero, Features, StudyModes, Stats, Testimonials...
│   ├── myDecks/         # DeckListRow
│   └── study/           # Flashcards, Quiz, Match, Write, StudyComplete
├── routes/              # AppRouter.tsx
├── services/            # deckService, cardService, studyService, achievementService...
├── store/               # authStore (Zustand), uiStore (Zustand)
└── types/               # User, Deck, Flashcard, StudySession, Achievement...
```

---

## Backend Integration

The app currently runs on mock data. To connect a real API:

1. Copy `.env.example` to `.env.local`
2. Set `VITE_API_URL` to your API base URL
3. In each file under `src/services/`, replace the mock return values with `http.get/post/patch/delete` calls

```bash
cp .env.example .env.local
# VITE_API_URL=http://localhost:3000/api
```

Every service method is annotated with a `// TODO(backend):` comment indicating the corresponding endpoint:

```ts
// src/services/deckService.ts
async getAll(): Promise<Deck[]> {
  await delay(400)           // ← remove
  return MOCK_DECKS          // ← replace with: return http.get<Deck[]>('/decks')
},
```

---

## Environment Variables

| Variable | Description | Default |
|---|---|---|
| `VITE_API_URL` | Backend API base URL | `""` (mock mode) |

---

## Pages

| Page | Path | Description |
|---|---|---|
| Home | `/` | Landing — hero, features, study mode previews |
| Pricing | `/pricing` | Free vs Pro comparison, FAQ accordion |
| Sign In | `/sign-in` | Email + password login |
| Sign Up | `/sign-up` | Registration with password strength indicator |
| Forgot Password | `/forgot-password` | Animated reset success screen |
| Dashboard | `/dashboard` | Continue studying, my decks, recommendations, XP card |
| Discover | `/discover` | Debounced search, category/language/sort filters |
| My Decks | `/my-decks` | Grid/list toggle, tabs by visibility, instant search |
| Deck Detail | `/decks/:id` | Card list, progress block, study mode buttons |
| Create Deck | `/decks/new` | Metadata form + drag-to-reorder card editor |
| Edit Deck | `/decks/:id/edit` | Edit existing cards and deck metadata |
| Flashcards | `/study/:id/flashcards` | 3D flip, SM-2 rating buttons |
| Quiz | `/study/:id/quiz` | Multiple choice with randomized distractors |
| Match | `/study/:id/match` | Tile pairing game with live timer |
| Write | `/study/:id/write` | Free-text input with normalized comparison |
| Profile | `/profile` | Stats, session history, achievements grid |
| 404 | `*` | Animated not-found page |

---

## Development Notes

- The auth store starts in an authenticated state with a mock user — all app pages are directly accessible during development
- The `src/mock/` directory is dev-only and can be removed when connecting a real backend
- `delay()` in `src/services/http.ts` simulates network latency; remove it when switching to real API calls
