import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { ROUTES } from '@/constants/routes'

export default function CtaSection() {
  return (
    <section className="relative overflow-hidden bg-slate-950 px-4 py-24 text-center">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-700/20 blur-[100px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative mx-auto max-w-2xl"
      >
        <h2 className="font-display text-4xl font-extrabold text-white sm:text-5xl">
          Start remembering more today.
        </h2>
        <p className="mx-auto mt-5 max-w-lg text-lg text-slate-400">
          Join 50,000 learners who switched from highlighting to actually retaining.
        </p>
        <Link
          to={ROUTES.SIGN_UP}
          className="group mt-8 inline-flex items-center gap-2 rounded-full bg-indigo-600 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-indigo-900/40 hover:bg-indigo-500 transition-all duration-200"
        >
          Create your free account
          <ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" />
        </Link>
        <p className="mt-4 text-sm text-slate-600">No credit card required · Free forever</p>
      </motion.div>
    </section>
  )
}
