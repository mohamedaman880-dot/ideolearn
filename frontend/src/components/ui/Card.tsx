import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface SurfaceProps {
  children: ReactNode
  className?: string
}

export function Card({ children, className }: SurfaceProps) {
  return (
    <div
      className={cn(
        'rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-xs',
        className
      )}
    >
      {children}
    </div>
  )
}

export function Panel({ children, className }: SurfaceProps) {
  return (
    <aside
      className={cn(
        'rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-5 sm:p-6 shadow-sm',
        className
      )}
    >
      {children}
    </aside>
  )
}
