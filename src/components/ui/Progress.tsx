import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'

interface ProgressProps {
  value: number        // 0–100
  max?: number
  size?: 'sm' | 'md' | 'lg'
  variant?: 'default' | 'success' | 'warning' | 'xp'
  showLabel?: boolean
  label?: string
  className?: string
  animated?: boolean
}

const trackSize = { sm: 'h-1.5', md: 'h-2.5', lg: 'h-4' }

const fillVariant = {
  default: 'bg-indigo-500',
  success: 'bg-emerald-500',
  warning: 'bg-amber-500',
  xp:      'bg-gradient-to-r from-amber-400 to-orange-500',
}

export default function Progress({
  value,
  max = 100,
  size = 'md',
  variant = 'default',
  showLabel = false,
  label,
  className,
  animated = true,
}: ProgressProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100))

  return (
    <div className={cn('w-full space-y-1', className)}>
      {(showLabel || label) && (
        <div className="flex items-center justify-between">
          {label && <span className="text-xs font-medium text-slate-600">{label}</span>}
          {showLabel && (
            <span className="text-xs font-semibold text-slate-500">
              {Math.round(pct)}%
            </span>
          )}
        </div>
      )}
      <div
        role="progressbar"
        aria-valuenow={value}
        aria-valuemax={max}
        aria-valuemin={0}
        className={cn(
          'w-full overflow-hidden rounded-full bg-slate-100',
          trackSize[size],
        )}
      >
        <motion.div
          className={cn('h-full rounded-full', fillVariant[variant])}
          initial={animated ? { width: 0 } : { width: `${pct}%` }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
      </div>
    </div>
  )
}
