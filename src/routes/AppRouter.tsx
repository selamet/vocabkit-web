import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ROUTES } from '@/constants/routes'
import { useScrollToTop } from '@/hooks/useScrollToTop'

import PublicLayout from '@/layouts/PublicLayout'
import AuthLayout from '@/layouts/AuthLayout'
import AppLayout from '@/layouts/AppLayout'

import HomePage from '@/pages/HomePage'
import SignInPage from '@/pages/auth/SignInPage'
import SignUpPage from '@/pages/auth/SignUpPage'
import ForgotPasswordPage from '@/pages/auth/ForgotPasswordPage'
import DashboardPage from '@/pages/DashboardPage'
import DiscoverPage from '@/pages/DiscoverPage'
import MyDecksPage from '@/pages/MyDecksPage'
import DeckDetailPage from '@/pages/DeckDetailPage'
import CreateDeckPage from '@/pages/deck/CreateDeckPage'
import EditDeckPage from '@/pages/deck/EditDeckPage'
import FlashcardsPage from '@/pages/study/FlashcardsPage'
import QuizPage from '@/pages/study/QuizPage'
import MatchPage from '@/pages/study/MatchPage'
import WritePage from '@/pages/study/WritePage'
import ProfilePage from '@/pages/ProfilePage'
import PricingPage from '@/pages/PricingPage'
import NotFoundPage from '@/pages/NotFoundPage'

function ScrollToTop() {
  useScrollToTop()
  return null
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        {/* Public routes */}
        <Route element={<PublicLayout />}>
          <Route path={ROUTES.HOME} element={<HomePage />} />
          <Route path={ROUTES.PRICING} element={<PricingPage />} />
        </Route>

        {/* Auth routes */}
        <Route element={<AuthLayout />}>
          <Route path={ROUTES.SIGN_IN} element={<SignInPage />} />
          <Route path={ROUTES.SIGN_UP} element={<SignUpPage />} />
          <Route path={ROUTES.FORGOT_PASSWORD} element={<ForgotPasswordPage />} />
        </Route>

        {/* App routes */}
        <Route element={<AppLayout />}>
          <Route path={ROUTES.DASHBOARD} element={<DashboardPage />} />
          <Route path={ROUTES.DISCOVER} element={<DiscoverPage />} />
          <Route path={ROUTES.MY_DECKS} element={<MyDecksPage />} />
          <Route path={ROUTES.DECK_DETAIL} element={<DeckDetailPage />} />
          <Route path={ROUTES.CREATE_DECK} element={<CreateDeckPage />} />
          <Route path={ROUTES.EDIT_DECK}   element={<EditDeckPage />} />
          <Route path={ROUTES.STUDY_FLASHCARDS} element={<FlashcardsPage />} />
          <Route path={ROUTES.STUDY_QUIZ}  element={<QuizPage />} />
          <Route path={ROUTES.STUDY_MATCH} element={<MatchPage />} />
          <Route path={ROUTES.STUDY_WRITE} element={<WritePage />} />
          <Route path={ROUTES.PROFILE} element={<ProfilePage />} />
        </Route>

        <Route path={ROUTES.NOT_FOUND} element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}
