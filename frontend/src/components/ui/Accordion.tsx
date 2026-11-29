import { ChevronDown } from 'lucide-react'
import { createContext, use, useId, useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface AccordionContextValue {
  openIds: string[]
  toggle: (id: string) => void
  baseId: string
}

const AccordionContext = createContext<AccordionContextValue | null>(null)
const ItemIdContext = createContext<string | null>(null)

function AccordionRoot({
  defaultOpenIds = [],
  allowMultiple = false,
  children,
  className,
}: {
  defaultOpenIds?: string[]
  allowMultiple?: boolean
  children: ReactNode
  className?: string
}) {
  const [openIds, setOpenIds] = useState<string[]>(defaultOpenIds)
  const baseId = useId()

  const toggle = (id: string) => {
    setOpenIds((prev) => {
      const exists = prev.includes(id)
      if (exists) return prev.filter((item) => item !== id)
      return allowMultiple ? [...prev, id] : [id]
    })
  }

  return (
    <AccordionContext value={{ openIds, toggle, baseId }}>
      <div className={cn('divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]', className)}>
        {children}
      </div>
    </AccordionContext>
  )
}

function AccordionItem({
  id,
  children,
  className,
}: {
  id: string
  children: ReactNode
  className?: string
}) {
  return (
    <ItemIdContext value={id}>
      <div className={cn('py-1', className)}>{children}</div>
    </ItemIdContext>
  )
}

function AccordionTrigger({
  children,
  meta,
  className,
}: {
  children: ReactNode
  meta?: ReactNode
  className?: string
}) {
  const ctx = use(AccordionContext)
  const itemId = use(ItemIdContext)
  if (!ctx || !itemId) throw new Error('Accordion.Trigger must sit inside Accordion.Item')
  const isOpen = ctx.openIds.includes(itemId)

  return (
    <button
      id={`${ctx.baseId}-trig-${itemId}`}
      type="button"
      aria-expanded={isOpen}
      aria-controls={`${ctx.baseId}-body-${itemId}`}
      onClick={() => ctx.toggle(itemId)}
      className={cn(
        'flex w-full items-center justify-between gap-4 py-4 text-start text-base font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--brand-navy)] dark:hover:text-[var(--brand-gold)] cursor-pointer',
        className
      )}
    >
      <span className="flex flex-1 flex-wrap items-center gap-2.5">
        <span>{children}</span>
        {meta}
      </span>
      <ChevronDown
        className={cn(
          'h-5 w-5 shrink-0 text-[var(--text-muted)] transition-transform duration-200',
          isOpen && 'rotate-180 text-[var(--brand-navy)] dark:text-[var(--brand-gold)]'
        )}
        aria-hidden="true"
      />
    </button>
  )
}

function AccordionContent({ children, className }: { children: ReactNode; className?: string }) {
  const ctx = use(AccordionContext)
  const itemId = use(ItemIdContext)
  if (!ctx || !itemId) throw new Error('Accordion.Content must sit inside Accordion.Item')
  const isOpen = ctx.openIds.includes(itemId)
  if (!isOpen) return null

  return (
    <div
      id={`${ctx.baseId}-body-${itemId}`}
      role="region"
      aria-labelledby={`${ctx.baseId}-trig-${itemId}`}
      className={cn('pb-5 pe-8 text-sm leading-relaxed text-[var(--text-secondary)]', className)}
    >
      {children}
    </div>
  )
}

export const Accordion = {
  Root: AccordionRoot,
  Item: AccordionItem,
  Trigger: AccordionTrigger,
  Content: AccordionContent,
}
