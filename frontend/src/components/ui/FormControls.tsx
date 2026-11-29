import { Search, X } from 'lucide-react'
import type {
  InputHTMLAttributes,
  ReactNode,
  Ref,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from 'react'
import { useLanguage } from '@/context/LanguageContext'
import { cn } from '@/lib/utils'

interface FieldWrapperProps {
  id?: string
  label: string
  hint?: string
  error?: string
  required?: boolean
  children: ReactNode
  className?: string
}

export function FieldWrapper({
  id,
  label,
  hint,
  error,
  required,
  children,
  className,
}: FieldWrapperProps) {
  return (
    <div className={cn('flex flex-col gap-1.5 text-start', className)}>
      <label htmlFor={id} className="text-sm font-semibold text-[var(--text-primary)]">
        {label}
        {required ? (
          <span className="ms-1 text-[var(--status-danger-text)]" aria-hidden="true">
            *
          </span>
        ) : null}
      </label>
      {children}
      {error ? (
        <p role="alert" className="text-xs font-medium text-[var(--status-danger-text)]">
          {error}
        </p>
      ) : hint ? (
        <p className="text-xs text-[var(--text-muted)]">{hint}</p>
      ) : null}
    </div>
  )
}

const controlBase =
  'w-full rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--brand-navy)] dark:focus:border-[var(--brand-gold)] focus:outline-none disabled:cursor-not-allowed disabled:opacity-60'

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean
  ref?: Ref<HTMLInputElement>
}

export function Input({ className, hasError, ref, ...props }: InputProps) {
  return (
    <input
      ref={ref}
      aria-invalid={hasError || undefined}
      className={cn(
        controlBase,
        'min-h-11 py-2',
        hasError && 'border-[var(--status-danger-text)]',
        className
      )}
      {...props}
    />
  )
}

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  hasError?: boolean
  ref?: Ref<HTMLTextAreaElement>
}

export function Textarea({ className, hasError, rows = 4, ref, ...props }: TextareaProps) {
  return (
    <textarea
      ref={ref}
      rows={rows}
      aria-invalid={hasError || undefined}
      className={cn(
        controlBase,
        'py-2.5 leading-relaxed',
        hasError && 'border-[var(--status-danger-text)]',
        className
      )}
      {...props}
    />
  )
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  hasError?: boolean
  ref?: Ref<HTMLSelectElement>
}

export function Select({ className, hasError, children, ref, ...props }: SelectProps) {
  return (
    <select
      ref={ref}
      aria-invalid={hasError || undefined}
      className={cn(
        controlBase,
        'min-h-11 py-2 pe-8 cursor-pointer',
        hasError && 'border-[var(--status-danger-text)]',
        className
      )}
      {...props}
    >
      {children}
    </select>
  )
}

interface SearchFieldProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  ariaLabel?: string
  clearLabel?: string
  className?: string
  id?: string
}

export function SearchField({
  value,
  onChange,
  placeholder,
  ariaLabel,
  clearLabel,
  className,
  id,
}: SearchFieldProps) {
  const { t } = useLanguage()
  return (
    <div className={cn('relative flex items-center', className)}>
      <Search
        className="pointer-events-none absolute start-3.5 h-4 w-4 text-[var(--text-muted)]"
        aria-hidden="true"
      />
      <input
        id={id}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel ?? placeholder ?? t.common.search}
        className={cn(controlBase, 'min-h-11 ps-10 pe-10 py-2')}
      />
      {value ? (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label={clearLabel ?? t.common.clearSearch}
          className="absolute end-2 inline-flex h-8 w-8 items-center justify-center rounded-md text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      ) : null}
    </div>
  )
}

interface FilterChipProps {
  label: string
  active: boolean
  onClick: () => void
  count?: number
}

export function FilterChip({ label, active, onClick, count }: FilterChipProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        'inline-flex min-h-10 items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium transition-colors cursor-pointer',
        active
          ? 'border-[var(--brand-navy)] bg-[var(--brand-navy)] text-white dark:border-[var(--brand-gold)] dark:bg-[var(--brand-gold)] dark:text-[var(--text-on-gold)]'
          : 'border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)]'
      )}
    >
      <span>{label}</span>
      {count !== undefined ? (
        <span
          className={cn(
            'rounded-full px-1.5 py-0.5 text-xs font-semibold',
            active ? 'bg-white/20 text-current' : 'bg-[var(--bg-subtle)] text-[var(--text-muted)]'
          )}
        >
          {count}
        </span>
      ) : null}
    </button>
  )
}

interface SwitchToggleProps {
  id?: string
  checked: boolean
  onChange: (checked: boolean) => void
  label: string
  description?: string
}

export function SwitchToggle({ id, checked, onChange, label, description }: SwitchToggleProps) {
  return (
    <label
      htmlFor={id}
      className="flex cursor-pointer items-center justify-between gap-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3"
    >
      <span className="flex flex-col text-start">
        <span className="text-sm font-semibold text-[var(--text-primary)]">{label}</span>
        {description ? <span className="text-xs text-[var(--text-muted)]">{description}</span> : null}
      </span>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn(
          'relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors',
          checked
            ? 'border-transparent bg-[var(--brand-navy)] dark:bg-[var(--brand-gold)]'
            : 'border-[var(--border-default)] bg-[var(--bg-muted)]'
        )}
      >
        <span
          className={cn(
            'inline-block h-4 w-4 rounded-full bg-white shadow-xs transition-transform dark:bg-[#161332]',
            checked
              ? 'translate-x-5 rtl:-translate-x-5'
              : 'translate-x-1 rtl:-translate-x-1'
          )}
        />
      </button>
    </label>
  )
}
