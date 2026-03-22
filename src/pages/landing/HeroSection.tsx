import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import { ROUTES } from '@/constants/routes'

const FLOATING_CARDS = [
  { front: '食べる',   back: 'to eat',        rotate: '-6deg',  x: '-60%', y: '10%',  delay: 0 },
  { front: 'Ephemeral', back: 'lasting a short time', rotate: '5deg', x: '55%', y: '5%', delay: 0.15 },
  { front: 'mitochondria', back: 'powerhouse of the cell', rotate: '-3deg', x: '-50%', y: '65%', delay: 0.3 },
  { front: 'hacer',    back: 'to make / to do', rotate: '7deg', x: '50%', y: '60%', delay: 0.1 },
]

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-slate-950 px-4 pb-32 pt-20 sm:pt-28">
      {/* Background blobs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-0 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/4 rounded-full bg-indigo-600/20 blur-[120px]" />
        <div className="absolute right-1/4 top-1/3 h-[400px] w-[400px] translate-x-1/2 rounded-full bg-violet-600/15 blur-[100px]" />
        <div className="absolute bottom-0 left-1/2 h-[300px] w-[800px] -translate-x-1/2 rounded-full bg-indigo-800/20 blur-[80px]" />
      </div>

      <div className="relative mx-auto max-w-5xl text-center">
        {/* Pill badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-sm font-medium text-indigo-300"
        >
          <Sparkles size={14} />
          Spaced repetition · 4 study modes · 100% free to start
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-5xl font-extrabold leading-tight text-white sm:text-6xl lg:text-7xl"
        >
          Learn anything.
          <br />
          <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-purple-400 bg-clip-text text-transparent">
            Actually remember it.
          </span>
        </motion.h1>

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-400"
        >
          VocabKit uses spaced repetition and four study modes to help you master
          vocabulary, concepts, and facts — faster than any textbook.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Link
            to={ROUTES.SIGN_UP}
            className="group flex items-center gap-2 rounded-full bg-indigo-600 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-indigo-900/40 hover:bg-indigo-500 transition-all duration-200"
          >
            Start for free
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
          <Link
            to={ROUTES.DISCOVER}
            className="rounded-full border border-slate-700 px-7 py-3.5 text-base font-medium text-slate-300 hover:border-slate-500 hover:text-white transition-all duration-200"
          >
            Browse decks
          </Link>
        </motion.div>

        {/* Social proof */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-6 text-sm text-slate-600"
        >
          Trusted by <span className="font-semibold text-slate-400">50,000+</span> students worldwide
        </motion.p>

        {/* Floating flashcards */}
        <div className="relative mt-20 h-64 sm:h-72">
          {FLOATING_CARDS.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4 + card.delay }}
              style={{ rotate: card.rotate, left: '50%', top: 0, x: card.x, y: card.y }}
              className="absolute w-44 cursor-default"
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: 'easeInOut', delay: i * 0.6 }}
                className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm shadow-xl"
              >
                <p className="text-center text-lg font-bold text-white">{card.front}</p>
                <div className="my-2 border-t border-white/10" />
                <p className="text-center text-xs text-slate-400">{card.back}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
