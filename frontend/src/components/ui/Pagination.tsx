import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useLanguage } from '@/context/LanguageContext'

interface PaginationProps {
  page: number
  totalPages: number
  onPageChange: (page: number) => void
}

export function Pagination({ page, totalPages, onPageChange }: PaginationProps) {
  const { t } = useLanguage()
  if (totalPages <= 1) return null

  const label = t.common.pageOf
    .replace('{page}', String(page))
    .replace('{total}', String(totalPages))

  return (
    <nav
      aria-label={t.nav.paginationLabel}
      className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-5"
    >
      <span className="text-sm font-medium text-[var(--text-muted)]">{label}</span>
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          <ChevronLeft className="rtl-flip h-4 w-4" aria-hidden="true" />
          <span>{t.common.previous}</span>
        </Button>
        <div className="hidden items-center gap-1 sm:flex">
          {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNum) => (
            <Button
              key={pageNum}
              variant={pageNum === page ? 'primary' : 'ghost'}
              size="sm"
              aria-current={pageNum === page ? 'page' : undefined}
              onClick={() => onPageChange(pageNum)}
              className="min-w-9 px-2.5"
            >
              {pageNum}
            </Button>
          ))}
        </div>
        <Button
          variant="outline"
          size="sm"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          <span>{t.common.next}</span>
          <ChevronRight className="rtl-flip h-4 w-4" aria-hidden="true" />
        </Button>
      </div>
    </nav>
  )
}
