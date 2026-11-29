import ideolearnLogo from '@/assets/ideolearn-logo.jpg'
import { useLanguage } from '@/context/LanguageContext'
import { cn } from '@/lib/utils'

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg'
  showText?: boolean
  inverted?: boolean
  className?: string
}

export function BrandLogo({
  size = 'md',
  showText = true,
  inverted = false,
  className,
}: BrandLogoProps) {
  const { t } = useLanguage()

  const boxSizes = {
    sm: 'h-9 w-9 p-0.5',
    md: 'h-11 w-11 p-1',
    lg: 'h-14 w-14 p-1',
  }

  return (
    <span className={cn('inline-flex items-center gap-3', className)}>
      <span
        className={cn(
          'inline-flex shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[var(--border-default)] bg-white shadow-xs',
          boxSizes[size]
        )}
      >
        <img
          src={ideolearnLogo}
          alt={t.brand.logoAlt}
          className="h-full w-full object-contain"
        />
      </span>
      {showText ? (
        <span className="flex flex-col text-start">
          <span
            className={cn(
              'font-display text-lg font-extrabold leading-none tracking-tight',
              inverted ? 'text-white' : 'text-[var(--text-primary)]'
            )}
          >
            {t.brand.name}
          </span>
          <span
            className={cn(
              'mt-1 hidden text-[11px] font-medium leading-none sm:block',
              inverted ? 'text-[var(--text-on-navy-muted)]' : 'text-[var(--text-muted)]'
            )}
          >
            {t.brand.tagline}
          </span>
        </span>
      ) : null}
    </span>
  )
}
