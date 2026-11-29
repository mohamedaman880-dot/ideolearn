import type { ReactNode, TdHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

function TableRoot({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className="w-full overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <table className={cn('w-full border-collapse text-start text-sm', className)}>
        {children}
      </table>
    </div>
  )
}

function TableHeader({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <thead
      className={cn(
        'border-b border-[var(--border-default)] bg-[var(--bg-subtle)] text-xs font-semibold text-[var(--text-secondary)]',
        className
      )}
    >
      {children}
    </thead>
  )
}

function TableBody({ children, className }: { children: ReactNode; className?: string }) {
  return <tbody className={cn('divide-y divide-[var(--border-subtle)]', className)}>{children}</tbody>
}

function TableRow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <tr className={cn('transition-colors hover:bg-[var(--bg-subtle)]/55', className)}>
      {children}
    </tr>
  )
}

function TableHead({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <th scope="col" className={cn('px-4 py-3 text-start font-semibold whitespace-nowrap', className)}>
      {children}
    </th>
  )
}

function TableCell({
  children,
  className,
  ...props
}: TdHTMLAttributes<HTMLTableCellElement> & {
  children: ReactNode
}) {
  return (
    <td className={cn('px-4 py-3.5 align-middle text-[var(--text-primary)]', className)} {...props}>
      {children}
    </td>
  )
}

export const Table = {
  Root: TableRoot,
  Header: TableHeader,
  Body: TableBody,
  Row: TableRow,
  Head: TableHead,
  Cell: TableCell,
}
