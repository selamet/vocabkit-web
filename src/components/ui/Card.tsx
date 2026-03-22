import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'

interface CardProps {
  children: React.ReactNode
  className?: string
  hoverable?: boolean
  onClick?: () => void
  padding?: 'none' | 'sm' | 'md' | 'lg'
}

const paddingMap = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
}

export default function Card({
  children,
  className,
  hoverable = false,
  onClick,
  padding = 'md',
}: CardProps) {
  const isInteractive = hoverable || !!onClick

  return (
    <motion.div
      onClick={onClick}
      whileHover={isInteractive ? { y: -2 } : undefined}
      transition={{ duration: 0.15 }}
      className={cn(
        'bg-white rounded-2xl',
        'shadow-[0_1px_3px_0_rgb(0_0_0/0.06),0_1px_2px_-1px_rgb(0_0_0/0.06)]',
        isInteractive && [
          'cursor-pointer',
          'hover:shadow-[0_10px_25px_-5px_rgb(79_70_229/0.12),0_4px_6px_-2px_rgb(79_70_229/0.05)]',
          'transition-shadow duration-200',
        ],
        paddingMap[padding],
        className,
      )}
    >
      {children}
    </motion.div>
  )
}
