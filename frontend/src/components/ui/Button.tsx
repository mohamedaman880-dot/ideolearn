import { Loader2 } from 'lucide-react'
import type { ButtonHTMLAttributes, ReactNode, Ref } from 'react'
import { Link, type LinkProps } from 'react-router-dom'
import { cn } from '@/lib/utils'

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'accent'
  | 'outline'
  | 'ghost'
  | 'text'
  | 'icon'
  | 'danger'
  | 'whatsapp'

export type ButtonSize = 'sm' | 'md' | 'lg'

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--brand-navy)] text-white hover:bg-[var(--brand-navy-deep)] active:scale-[0.99] border border-transparent shadow-xs dark:bg-[var(--brand-gold)] dark:text-[var(--text-on-gold)] dark:hover:bg-[var(--brand-gold-hover)]',
  secondary:
    'bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:bg-[var(--bg-muted)] border border-[var(--border-default)]',
  accent:
    'bg-[var(--brand-gold)] text-[var(--text-on-gold)] hover:bg-[var(--brand-gold-hover)] active:scale-[0.99] border border-transparent font-semibold shadow-xs',
  outline:
    'bg-transparent text-[var(--text-primary)] border border-[var(--border-strong)] hover:bg-[var(--bg-subtle)]',
  ghost:
    'bg-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)] border border-transparent',
  text: 'bg-transparent text-[var(--brand-navy)] dark:text-[var(--brand-gold)] hover:underline border border-transparent px-1 py-0.5 min-h-0',
  icon: 'bg-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)] p-0',
  danger:
    'bg-[var(--status-danger-bg)] text-[var(--status-danger-text)] border border-[var(--status-danger-border)] hover:opacity-90',
  whatsapp:
    'bg-[var(--whatsapp-bg)] text-[var(--whatsapp-text)] hover:bg-[var(--whatsapp-bg-hover)] border border-transparent shadow-xs',
}

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-9 px-3.5 py-1.5 text-sm rounded-lg gap-1.5',
  md: 'min-h-11 px-5 py-2.5 text-sm rounded-lg gap-2',
  lg: 'min-h-12 px-6 py-3 text-base rounded-xl gap-2.5',
}

const ICON_SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-9 w-9 rounded-lg',
  md: 'h-11 w-11 rounded-lg',
  lg: 'h-12 w-12 rounded-xl',
}

export function getButtonClasses(variant: ButtonVariant = 'primary', size: ButtonSize = 'md', className?: string) {
  return cn(
    'inline-flex items-center justify-center font-semibold transition-colors duration-150 select-none cursor-pointer disabled:pointer-events-none disabled:opacity-50',
    variant === 'icon' ? ICON_SIZE_CLASSES[size] : SIZE_CLASSES[size],
    VARIANT_CLASSES[variant],
    className
  )
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  isLoading?: boolean
  ref?: Ref<HTMLButtonElement>
}

export function Button({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled,
  className,
  children,
  type = 'button',
  ref,
  ...props
}: ButtonProps) {
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || isLoading}
      className={getButtonClasses(variant, size, className)}
      {...props}
    >
      {isLoading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : null}
      {children}
    </button>
  )
}

export interface ButtonLinkProps extends LinkProps {
  variant?: ButtonVariant
  size?: ButtonSize
  children: ReactNode
}

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link className={getButtonClasses(variant, size, className)} {...props}>
      {children}
    </Link>
  )
}
