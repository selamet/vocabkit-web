import { cn } from '@/utils/cn'
import Container from './Container'

interface PageSectionProps {
  children: React.ReactNode
  className?: string
  containerSize?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
  containerClassName?: string
  id?: string
}

export default function PageSection({
  children,
  className,
  containerSize,
  containerClassName,
  id,
}: PageSectionProps) {
  return (
    <section id={id} className={cn('py-16 sm:py-20', className)}>
      <Container size={containerSize} className={containerClassName}>
        {children}
      </Container>
    </section>
  )
}
