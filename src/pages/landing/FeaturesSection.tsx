import { motion } from 'framer-motion'
import { BrainCircuit, Repeat2, Users, BarChart3, Zap, Globe } from 'lucide-react'
import PageSection from '@/components/layout/PageSection'

const FEATURES = [
  {
    icon: BrainCircuit,
    color: 'bg-indigo-100 text-indigo-600',
    title: 'Spaced Repetition',
    desc: 'Smart scheduling shows you cards right before you forget them, cutting study time by up to 70%.',
  },
  {
    icon: Repeat2,
    color: 'bg-violet-100 text-violet-600',
    title: '4 Study Modes',
    desc: 'Flashcards, Quiz, Match, and Write — each targeting a different type of recall.',
  },
  {
    icon: BarChart3,
    color: 'bg-emerald-100 text-emerald-600',
    title: 'Progress Tracking',
    desc: 'Visual mastery bars, streaks, and XP make your learning progress impossible to ignore.',
  },
  {
    icon: Globe,
    color: 'bg-sky-100 text-sky-600',
    title: 'Any Subject',
    desc: 'Languages, science, history, coding — if it can be on a card, you can master it.',
  },
  {
    icon: Zap,
    color: 'bg-amber-100 text-amber-600',
    title: 'Gamified XP',
    desc: 'Earn points, unlock achievements, and maintain streaks that keep you coming back.',
  },
  {
    icon: Users,
    color: 'bg-rose-100 text-rose-600',
    title: 'Community Decks',
    desc: 'Browse thousands of decks created by other learners, or share your own with the world.',
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}
const itemVariants = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
}

export default function FeaturesSection() {
  return (
    <PageSection className="bg-white" id="features">
      <div className="text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-indigo-500">Why VocabKit</p>
        <h2 className="mt-2 font-display text-4xl font-bold text-slate-900">
          Everything you need to actually learn
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-slate-500">
          Built for students who are serious about retaining what they study.
        </p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {FEATURES.map((f) => (
          <motion.div
            key={f.title}
            variants={itemVariants}
            className="group rounded-2xl border border-slate-100 bg-slate-50 p-6 transition-all duration-200 hover:border-indigo-100 hover:bg-indigo-50/40 hover:shadow-md"
          >
            <div className={`mb-4 inline-flex size-11 items-center justify-center rounded-xl ${f.color}`}>
              <f.icon size={22} />
            </div>
            <h3 className="mb-1.5 font-display text-base font-semibold text-slate-900">{f.title}</h3>
            <p className="text-sm leading-relaxed text-slate-500">{f.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </PageSection>
  )
}
