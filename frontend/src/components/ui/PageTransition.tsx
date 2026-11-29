import type { ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { cn } from '@/lib/utils'

interface PageTransitionProps {
  children: ReactNode
  className?: string
}

export function PageTransition({ children, className }: PageTransitionProps) {
  const { pathname } = useLocation()

  return (
    <div key={pathname} className={cn('page-enter', className)}>
      {children}
    </div>
  )
}
