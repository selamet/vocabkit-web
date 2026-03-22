import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'

interface LoadingStateProps {
  variant?: 'spinner' | 'skeleton' | 'dots'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  text?: string
}

export default function LoadingState({
  variant = 'spinner',
  size = 'md',
  className,
  text,
}: LoadingStateProps) {
  return (
    <div className={cn('flex flex-col items-center justify-center gap-3', className)}>
      {variant === 'spinner' && <Spinner size={size} />}
      {variant === 'dots' && <Dots />}
      {text && <p className="text-sm text-slate-400">{text}</p>}
    </div>
  )
}

const spinnerSize = { sm: 'size-5', md: 'size-8', lg: 'size-12' }

function Spinner({ size }: { size: 'sm' | 'md' | 'lg' }) {
  return (
    <div className={cn('relative', spinnerSize[size])}>
      <div className={cn(
        'absolute inset-0 rounded-full border-2 border-indigo-100',
        spinnerSize[size],
      )} />
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
        className={cn(
          'absolute inset-0 rounded-full border-2 border-transparent border-t-indigo-500',
          spinnerSize[size],
        )}
      />
    </div>
  )
}

function Dots() {
  return (
    <div className="flex gap-1.5">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="size-2 rounded-full bg-indigo-400"
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
        />
      ))}
    </div>
  )
}

/* ─── Skeleton helpers ─── */
interface SkeletonProps {
  className?: string
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        'animate-pulse rounded-lg bg-slate-200',
        className,
      )}
    />
  )
}

export function SkeletonCard() {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm space-y-3">
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-3 w-full" />
      <Skeleton className="h-3 w-2/3" />
      <div className="flex gap-2 pt-2">
        <Skeleton className="h-6 w-14 rounded-full" />
        <Skeleton className="h-6 w-14 rounded-full" />
      </div>
    </div>
  )
}
