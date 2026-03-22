import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'

interface MasteryRingProps {
  percentage: number   // 0–100
  size?: number        // px
  strokeWidth?: number
  className?: string
  label?: string
}

export default function MasteryRing({
  percentage,
  size = 80,
  strokeWidth = 6,
  className,
  label,
}: MasteryRingProps) {
  const r   = (size - strokeWidth) / 2
  const circ = 2 * Math.PI * r
  const pct  = Math.min(100, Math.max(0, percentage))
  const dash = (pct / 100) * circ

  const color =
    pct >= 80 ? '#10b981' :
    pct >= 50 ? '#6366f1' :
    pct >= 20 ? '#f59e0b' :
                '#e2e8f0'

  return (
    <div className={cn('relative inline-flex items-center justify-center', className)}>
      <svg width={size} height={size} className="-rotate-90">
        {/* Track */}
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#f1f5f9" strokeWidth={strokeWidth} />
        {/* Fill */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circ}
          initial={{ strokeDashoffset: circ }}
          animate={{ strokeDashoffset: circ - dash }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      </svg>
      <div className="absolute flex flex-col items-center leading-none">
        <span className="font-display text-lg font-bold text-slate-800">{Math.round(pct)}%</span>
        {label && <span className="text-xs text-slate-400">{label}</span>}
      </div>
    </div>
  )
}
