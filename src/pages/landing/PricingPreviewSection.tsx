import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { ROUTES } from '@/constants/routes'
import PageSection from '@/components/layout/PageSection'

const FREE_FEATURES = [
  'Unlimited decks & cards',
  'All 4 study modes',
  'Spaced repetition',
  'Progress tracking',
  'Public deck library',
]

const PRO_FEATURES = [
  'Everything in Free',
  'Offline mode',
  'Advanced analytics',
  'Classroom & sharing',
  'Priority support',
  'Early access to new modes',
]

export default function PricingPreviewSection() {
  return (
    <PageSection className="bg-white">
      <div className="text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-indigo-500">Pricing</p>
        <h2 className="mt-2 font-display text-4xl font-bold text-slate-900">
          Free forever. Upgrade when ready.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-slate-500">
          Everything you need to learn seriously is completely free.
          Pro unlocks power features for dedicated learners.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mt-12 mx-auto grid max-w-3xl gap-5 sm:grid-cols-2"
      >
        {/* Free */}
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Free</p>
          <p className="mt-2 font-display text-4xl font-extrabold text-slate-900">$0</p>
          <p className="mt-1 text-sm text-slate-400">Forever. No credit card.</p>
          <ul className="mt-6 space-y-3">
            {FREE_FEATURES.map((f) => (
              <li key={f} className="flex items-center gap-2.5 text-sm text-slate-600">
                <Check size={15} className="shrink-0 text-emerald-500" />
                {f}
              </li>
            ))}
          </ul>
          <Link
            to={ROUTES.SIGN_UP}
            className="mt-8 block rounded-full border border-slate-300 px-6 py-2.5 text-center text-sm font-semibold text-slate-700 hover:border-indigo-400 hover:text-indigo-600 transition-colors"
          >
            Get started free
          </Link>
        </div>

        {/* Pro */}
        <div className="relative rounded-3xl bg-indigo-600 p-8 text-white shadow-xl shadow-indigo-900/20 overflow-hidden">
          <div className="pointer-events-none absolute -right-8 -top-8 size-40 rounded-full bg-white/5" />
          <div className="pointer-events-none absolute -bottom-6 -left-6 size-32 rounded-full bg-white/5" />
          <div className="relative">
            <p className="text-xs font-bold uppercase tracking-widest text-indigo-300">Pro</p>
            <p className="mt-2 font-display text-4xl font-extrabold text-white">$8</p>
            <p className="mt-1 text-sm text-indigo-300">per month, billed monthly</p>
            <ul className="mt-6 space-y-3">
              {PRO_FEATURES.map((f) => (
                <li key={f} className="flex items-center gap-2.5 text-sm text-indigo-100">
                  <Check size={15} className="shrink-0 text-indigo-300" />
                  {f}
                </li>
              ))}
            </ul>
            <Link
              to={ROUTES.PRICING}
              className="mt-8 block rounded-full bg-white px-6 py-2.5 text-center text-sm font-semibold text-indigo-600 hover:bg-indigo-50 transition-colors"
            >
              See full pricing
            </Link>
          </div>
        </div>
      </motion.div>
    </PageSection>
  )
}
