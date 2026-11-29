import { createContext, use, useId, useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface TabsContextValue {
  activeValue: string
  setActiveValue: (value: string) => void
  baseId: string
}

const TabsContext = createContext<TabsContextValue | null>(null)

function TabsRoot({
  defaultValue,
  value,
  onValueChange,
  children,
  className,
}: {
  defaultValue: string
  value?: string
  onValueChange?: (val: string) => void
  children: ReactNode
  className?: string
}) {
  const [internalValue, setInternalValue] = useState(defaultValue)
  const baseId = useId()
  const activeValue = value ?? internalValue
  const setActiveValue = (next: string) => {
    if (value === undefined) setInternalValue(next)
    onValueChange?.(next)
  }

  return (
    <TabsContext value={{ activeValue, setActiveValue, baseId }}>
      <div className={className}>{children}</div>
    </TabsContext>
  )
}

function TabsList({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      role="tablist"
      className={cn(
        'inline-flex flex-wrap items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-1',
        className
      )}
    >
      {children}
    </div>
  )
}

function TabsTrigger({
  value,
  children,
  className,
}: {
  value: string
  children: ReactNode
  className?: string
}) {
  const ctx = use(TabsContext)
  if (!ctx) throw new Error('Tabs.Trigger must be used inside Tabs.Root')
  const selected = ctx.activeValue === value

  return (
    <button
      id={`${ctx.baseId}-tab-${value}`}
      type="button"
      role="tab"
      aria-selected={selected}
      aria-controls={`${ctx.baseId}-panel-${value}`}
      onClick={() => ctx.setActiveValue(value)}
      className={cn(
        'min-h-9 rounded-md px-3.5 py-1.5 text-sm font-semibold transition-colors cursor-pointer',
        selected
          ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs'
          : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]',
        className
      )}
    >
      {children}
    </button>
  )
}

function TabsContent({
  value,
  children,
  className,
}: {
  value: string
  children: ReactNode
  className?: string
}) {
  const ctx = use(TabsContext)
  if (!ctx) throw new Error('Tabs.Content must be used inside Tabs.Root')
  if (ctx.activeValue !== value) return null

  return (
    <div
      id={`${ctx.baseId}-panel-${value}`}
      role="tabpanel"
      aria-labelledby={`${ctx.baseId}-tab-${value}`}
      className={className}
    >
      {children}
    </div>
  )
}

export const Tabs = {
  Root: TabsRoot,
  List: TabsList,
  Trigger: TabsTrigger,
  Content: TabsContent,
}
