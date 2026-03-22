import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Check, X, Zap } from 'lucide-react'
import { ROUTES } from '@/constants/routes'
import PageSection from '@/components/layout/PageSection'

type Billing = 'monthly' | 'yearly'

const FREE_FEATURES = [
  { label: 'Unlimited decks & cards',   included: true },
  { label: 'All 4 study modes',         included: true },
  { label: 'Spaced repetition',         included: true },
  { label: 'Progress tracking',         included: true },
  { label: 'Community deck library',    included: true },
  { label: 'Offline mode',              included: false },
  { label: 'Advanced analytics',        included: false },
  { label: 'Classroom & team sharing',  included: false },
  { label: 'Priority support',          included: false },
  { label: 'Early feature access',      included: false },
]

const PRO_FEATURES = FREE_FEATURES.map((f) => ({ ...f, included: true }))

const FAQ = [
  {
    q: 'Can I use VocabKit for free forever?',
    a: 'Yes. The free plan is fully featured for individual learners — unlimited decks, all study modes, and spaced repetition. No credit card required, ever.',
  },
  {
    q: 'What is offline mode?',
    a: 'Pro users can download their decks and study without an internet connection. Perfect for commuting or travelling.',
  },
  {
    q: 'What does "classroom sharing" include?',
    a: 'Create shared workspaces for your class or team. Assign decks, track student progress, and collaborate on shared card sets.',
  },
  {
    q: 'Can I cancel anytime?',
    a: 'Yes. Cancel at any time from your account settings. You keep Pro access until the end of your billing period.',
  },
  {
    q: 'Is there a student discount?',
    a: 'We offer 50% off the yearly plan for verified students. Email us from your .edu address to apply.',
  },
]

export default function PricingPage() {
  const [billing, setBilling] = useState<Billing>('yearly')
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const monthlyPrice = billing === 'yearly' ? 5 : 8
  const yearlySaving = Math.round(((8 - 5) / 8) * 100)

  return (
    <div>
      {/* Hero */}
      <section className="bg-white px-4 pb-10 pt-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-500">Pricing</p>
          <h1 className="mt-2 font-display text-5xl font-extrabold text-slate-900">
            Simple, honest pricing
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-slate-500">
            Free forever for learners. Upgrade for power features when you're ready.
          </p>

          {/* Billing toggle */}
          <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-slate-200 bg-slate-50 p-1">
            {(['monthly', 'yearly'] as Billing[]).map((b) => (
              <button
                key={b}
                onClick={() => setBilling(b)}
                className={`rounded-full px-5 py-2 text-sm font-semibold capitalize transition-all ${
                  billing === b
                    ? 'bg-white text-indigo-700 shadow-sm ring-1 ring-slate-200'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {b}
                {b === 'yearly' && (
                  <span className="ml-1.5 rounded-full bg-emerald-100 px-1.5 py-0.5 text-xs text-emerald-700">
                    -{yearlySaving}%
                  </span>
                )}
              </button>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Plans */}
      <PageSection className="bg-slate-50 pt-6!">
        <div className="mx-auto grid max-w-4xl gap-5 sm:grid-cols-2">
          {/* Free */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="rounded-3xl border border-slate-200 bg-white p-8"
          >
            <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Free</p>
            <div className="mt-3 flex items-end gap-1">
              <span className="font-display text-5xl font-extrabold text-slate-900">$0</span>
              <span className="mb-1.5 text-slate-400">/mo</span>
            </div>
            <p className="mt-1 text-sm text-slate-400">No credit card · No limits</p>

            <Link
              to={ROUTES.SIGN_UP}
              className="mt-6 block rounded-full border border-slate-200 px-6 py-3 text-center text-sm font-semibold text-slate-700 hover:border-indigo-400 hover:text-indigo-600 transition-colors no-underline"
            >
              Get started free
            </Link>

            <ul className="mt-8 space-y-3">
              {FREE_FEATURES.map((f) => (
                <li key={f.label} className="flex items-center gap-2.5 text-sm">
                  {f.included
                    ? <Check size={15} className="shrink-0 text-emerald-500" />
                    : <X     size={15} className="shrink-0 text-slate-300" />
                  }
                  <span className={f.included ? 'text-slate-700' : 'text-slate-400'}>
                    {f.label}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Pro */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18 }}
            className="relative overflow-hidden rounded-3xl bg-indigo-600 p-8 shadow-2xl shadow-indigo-900/25"
          >
            <div className="pointer-events-none absolute -right-10 -top-10 size-48 rounded-full bg-white/5" />
            <div className="pointer-events-none absolute -bottom-8 -left-8 size-36 rounded-full bg-white/5" />

            <div className="relative">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold uppercase tracking-widest text-indigo-300">Pro</p>
                <span className="flex items-center gap-1 rounded-full bg-amber-400/20 px-2.5 py-1 text-xs font-semibold text-amber-300">
                  <Zap size={11} fill="currentColor" /> Most popular
                </span>
              </div>

              <div className="mt-3 flex items-end gap-1">
                <span className="font-display text-5xl font-extrabold text-white">${monthlyPrice}</span>
                <span className="mb-1.5 text-indigo-300">/mo</span>
              </div>
              <p className="mt-1 text-sm text-indigo-300">
                {billing === 'yearly' ? `Billed $${monthlyPrice * 12}/year` : 'Billed monthly'}
              </p>

              <Link
                to={ROUTES.SIGN_UP}
                className="mt-6 block rounded-full bg-white px-6 py-3 text-center text-sm font-semibold text-indigo-600 hover:bg-indigo-50 transition-colors no-underline"
              >
                Start Pro free trial
              </Link>

              <ul className="mt-8 space-y-3">
                {PRO_FEATURES.map((f) => (
                  <li key={f.label} className="flex items-center gap-2.5 text-sm">
                    <Check size={15} className="shrink-0 text-indigo-300" />
                    <span className="text-indigo-100">{f.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Future features note */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mx-auto mt-6 max-w-4xl rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-4"
        >
          <p className="text-center text-sm text-slate-500">
            🚀 <span className="font-semibold">Coming soon:</span> offline mode, classroom collaboration, leaderboards, and shared team workspaces.
          </p>
        </motion.div>
      </PageSection>

      {/* FAQ */}
      <PageSection className="bg-white" containerSize="md">
        <h2 className="mb-8 text-center font-display text-3xl font-bold text-slate-900">
          Frequently asked questions
        </h2>
        <div className="space-y-3">
          {FAQ.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="rounded-2xl border border-slate-200 bg-white overflow-hidden"
            >
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                aria-expanded={openFaq === i}
                className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-semibold text-slate-800 hover:text-indigo-700 transition-colors"
              >
                {item.q}
                <span className={`ml-3 shrink-0 text-slate-400 transition-transform ${openFaq === i ? 'rotate-180' : ''}`}>
                  ▾
                </span>
              </button>
              {openFaq === i && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="border-t border-slate-100 px-5 pb-4 pt-3"
                >
                  <p className="text-sm leading-relaxed text-slate-500">{item.a}</p>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </PageSection>
    </div>
  )
}
