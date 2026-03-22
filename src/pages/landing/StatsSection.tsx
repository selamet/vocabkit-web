import { motion } from 'framer-motion'
import PageSection from '@/components/layout/PageSection'

const STATS = [
  { value: '50K+',  label: 'Active learners' },
  { value: '2M+',   label: 'Cards studied today' },
  { value: '120K+', label: 'Decks published' },
  { value: '94%',   label: 'Retention rate' },
]

export default function StatsSection() {
  return (
    <PageSection className="bg-indigo-600 py-14! sm:py-16!">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ staggerChildren: 0.1 }}
        className="grid grid-cols-2 gap-8 lg:grid-cols-4"
      >
        {STATS.map((s) => (
          <motion.div
            key={s.label}
            variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
            className="text-center"
          >
            <p className="font-display text-4xl font-extrabold text-white">{s.value}</p>
            <p className="mt-1 text-sm font-medium text-indigo-200">{s.label}</p>
          </motion.div>
        ))}
      </motion.div>
    </PageSection>
  )
}
