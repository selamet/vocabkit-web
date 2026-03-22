import { cn } from '@/utils/cn'
import Button from './Button'

interface EmptyStateProps {
  icon?: React.ReactNode
  title: string
  description?: string
  action?: {
    label: string
    onClick: () => void
  }
  className?: string
}

export default function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center gap-4 rounded-2xl',
        'border-2 border-dashed border-slate-200 bg-slate-50/60 p-12 text-center',
        className,
      )}
    >
      {icon && (
        <div className="flex size-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-400">
          {icon}
        </div>
      )}
      <div className="space-y-1">
        <p className="font-display text-base font-semibold text-slate-700">{title}</p>
        {description && (
          <p className="text-sm text-slate-400 max-w-xs">{description}</p>
        )}
      </div>
      {action && (
        <Button size="sm" onClick={action.onClick}>
          {action.label}
        </Button>
      )}
    </div>
  )
}
