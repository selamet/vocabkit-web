import { motion } from 'framer-motion'
import PageSection from '@/components/layout/PageSection'

const TESTIMONIALS = [
  {
    name: 'Yuki Tanaka',
    role: 'JLPT N2 candidate',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Yuki',
    text: 'I went from struggling with N4 kanji to passing N2 in 8 months. The spaced repetition actually works — my retention is completely different from when I used paper flashcards.',
    stars: 5,
  },
  {
    name: 'Maria Gonzalez',
    role: 'Pre-med student, UCLA',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Maria',
    text: 'Anatomy was destroying me until I found VocabKit. I built a deck for every system and now I can recall 200+ bones and muscles without blanking on exams.',
    stars: 5,
  },
  {
    name: 'James Okonkwo',
    role: 'SAT prep, class of 2027',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=James',
    text: 'Raised my SAT verbal score by 80 points in 6 weeks. The quiz mode made vocab feel like a game instead of a chore. I was actually looking forward to study sessions.',
    stars: 5,
  },
  {
    name: 'Sophie Laurent',
    role: 'Software engineer, Paris',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Sophie',
    text: 'Used VocabKit to prepare for a job interview series. Made a deck of 60 system design concepts and nailed every question. The streak mechanic kept me consistent.',
    stars: 5,
  },
  {
    name: 'Kenji Watanabe',
    role: 'High school teacher',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Kenji',
    text: "I share decks with my students before every unit test. Engagement is up and the class average improved by a full letter grade. It's the best tool I've found.",
    stars: 5,
  },
  {
    name: 'Amira Hassan',
    role: 'Medical residency, Cairo',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Amira',
    text: "As a doctor with almost no free time, I needed something efficient. 15 minutes a day with VocabKit's match mode has kept my pharmacology sharp throughout residency.",
    stars: 5,
  },
]

export default function TestimonialsSection() {
  return (
    <PageSection className="bg-slate-50">
      <div className="text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-indigo-500">Testimonials</p>
        <h2 className="mt-2 font-display text-4xl font-bold text-slate-900">
          Learners who made it stick
        </h2>
      </div>

      <div className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3">
        {TESTIMONIALS.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, delay: (i % 3) * 0.1 }}
            className="mb-5 break-inside-avoid rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            {/* Stars */}
            <div className="mb-3 flex gap-0.5">
              {Array.from({ length: t.stars }).map((_, j) => (
                <span key={j} className="text-amber-400">★</span>
              ))}
            </div>
            <p className="text-sm leading-relaxed text-slate-700">"{t.text}"</p>
            <div className="mt-4 flex items-center gap-3">
              <img src={t.avatar} alt={t.name} className="size-9 rounded-full bg-indigo-100" />
              <div>
                <p className="text-sm font-semibold text-slate-900">{t.name}</p>
                <p className="text-xs text-slate-400">{t.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </PageSection>
  )
}
