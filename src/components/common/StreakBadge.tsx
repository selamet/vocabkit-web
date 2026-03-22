import { motion } from 'framer-motion'
import { Flame } from 'lucide-react'
import { cn } from '@/utils/cn'

interface StreakBadgeProps {
  streak: number
  size?: 'sm' | 'md' | 'lg'
  animate?: boolean
  className?: string
}

const sizeMap = {
  sm: { wrap: 'px-2.5 py-1 text-xs gap-1',    icon: 13 },
  md: { wrap: 'px-3.5 py-1.5 text-sm gap-1.5', icon: 16 },
  lg: { wrap: 'px-5 py-2.5 text-base gap-2',   icon: 20 },
}

const flameColor = (streak: number) =>
  streak >= 30 ? 'text-red-500' :
  streak >= 14 ? 'text-orange-500' :
  streak >= 7  ? 'text-amber-500' :
                 'text-yellow-400'

export default function StreakBadge({ streak, size = 'md', animate = false, className }: StreakBadgeProps) {
  const s = sizeMap[size]

  return (
    <div className={cn(
      'inline-flex items-center rounded-full font-semibold',
      'bg-gradient-to-r from-orange-50 to-amber-50 ring-1 ring-orange-200',
      s.wrap, className,
    )}>
      <motion.div
        animate={animate ? { scale: [1, 1.25, 1] } : {}}
        transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 1.5 }}
      >
        <Flame size={s.icon} className={flameColor(streak)} />
      </motion.div>
      <span className="text-orange-700">{streak} day{streak !== 1 ? 's' : ''}</span>
    </div>
  )
}
