import {
  ArrowRight,
  BookOpen,
  Building2,
  FileText,
  HelpCircle,
  Image as ImageIcon,
  Plus,
  Sparkles,
  Upload,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AuditActionBadge } from '@/components/domain/AdminBadges'
import { ButtonLink } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { EmptyState, ErrorState, TableSkeleton } from '@/components/ui/States'
import { Table } from '@/components/ui/Table'
import { useLanguage } from '@/context/LanguageContext'
import { ApiError } from '@/lib/api'
import { formatDateDisplay } from '@/lib/utils'
import { adminService } from '@/services/adminService'
import type { DashboardSummary } from '@/types/services'

export function AdminDashboardPage() {
  const { lang, t } = useLanguage()
  const [reloadKey, setReloadKey] = useState(0)
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [summary, setSummary] = useState<DashboardSummary | null>(null)

  useEffect(() => {
    let active = true
    setLoading(true)
    setLoadError(null)
    adminService
      .getDashboardSummary()
      .then((res) => {
        if (active) setSummary(res)
      })
      .catch((err) => {
        if (active) {
          setLoadError(err instanceof ApiError ? err.message : t.admin.dashboard.title)
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [reloadKey, t.admin.dashboard.title])

  const summaryCards = summary
    ? [
        {
          label: t.admin.nav.universities,
          to: '/admin/universities',
          icon: Building2,
          total: summary.counts.universities.total,
          published: summary.counts.universities.published,
          draft: summary.counts.universities.draft,
        },
        {
          label: t.admin.nav.programs,
          to: '/admin/programs',
          icon: BookOpen,
          total: summary.counts.programs.total,
          published: summary.counts.programs.published,
          draft: summary.counts.programs.draft,
        },
        {
          label: t.admin.nav.services,
          to: '/admin/services',
          icon: Sparkles,
          total: summary.counts.services.total,
          published: summary.counts.services.published,
          draft: summary.counts.services.draft,
        },
        {
          label: t.admin.nav.articles,
          to: '/admin/articles',
          icon: FileText,
          total: summary.counts.articles.total,
          published: summary.counts.articles.published,
          draft: summary.counts.articles.draft,
        },
        {
          label: t.admin.nav.faqs,
          to: '/admin/faqs',
          icon: HelpCircle,
          total: summary.counts.faqs.total,
          published: summary.counts.faqs.published,
          draft: summary.counts.faqs.draft,
        },
        {
          label: t.admin.nav.media,
          to: '/admin/media',
          icon: ImageIcon,
          total: summary.counts.mediaAssets,
          published: null,
          draft: null,
        },
      ]
    : []

  return (
    <div className="space-y-8 text-start">
      {/* Quick Actions */}
      <Card className="p-5 sm:p-6">
        <h2 className="mb-4 text-sm font-bold text-[var(--text-muted)]">
          {t.admin.dashboard.quickActions}
        </h2>
        <div className="flex flex-wrap gap-3">
          <ButtonLink to="/admin/universities?new=1" variant="primary" size="sm">
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>{t.admin.dashboard.newUniversity}</span>
          </ButtonLink>
          <ButtonLink to="/admin/programs?new=1" variant="accent" size="sm">
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>{t.admin.dashboard.newProgram}</span>
          </ButtonLink>
          <ButtonLink to="/admin/articles?new=1" variant="outline" size="sm">
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>{t.admin.dashboard.newArticle}</span>
          </ButtonLink>
          <ButtonLink to="/admin/media" variant="outline" size="sm">
            <Upload className="h-4 w-4" aria-hidden="true" />
            <span>{t.admin.dashboard.uploadMedia}</span>
          </ButtonLink>
        </div>
      </Card>

      {/* Summary Cards */}
      {loading ? (
        <TableSkeleton rows={3} />
      ) : loadError || !summary ? (
        <ErrorState
          title={t.common.retry}
          description={loadError ?? t.admin.dashboard.title}
          retryLabel={t.common.retry}
          onRetry={() => setReloadKey((k) => k + 1)}
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {summaryCards.map((item) => {
            const Icon = item.icon
            return (
              <Link key={item.label} to={item.to}>
                <Card className="p-5 transition-shadow hover:shadow-md">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-[var(--text-secondary)]">
                        {item.label}
                      </p>
                      <p className="font-numeric mt-2 text-3xl font-extrabold text-[var(--text-primary)]">
                        {item.total}
                      </p>
                    </div>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--bg-subtle)] text-[var(--brand-navy)] dark:text-[var(--brand-gold)]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>
                  {item.published !== null && item.draft !== null ? (
                    <div className="mt-4 flex items-center gap-3 border-t border-[var(--border-subtle)] pt-3 text-xs">
                      <span className="font-semibold text-[var(--status-success-text)]">
                        <span className="font-numeric font-bold">{item.published}</span> {t.common.published}
                      </span>
                      <span className="text-[var(--text-muted)]">·</span>
                      <span className="font-semibold text-[var(--status-warning-text)]">
                        <span className="font-numeric font-bold">{item.draft}</span> {t.common.draft}
                      </span>
                    </div>
                  ) : (
                    <div className="mt-4 border-t border-[var(--border-subtle)] pt-3 text-xs text-[var(--text-muted)]">
                      {t.admin.nav.media}
                    </div>
                  )}
                </Card>
              </Link>
            )
          })}
        </div>
      )}

      {/* Recent Activity */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-[var(--text-primary)]">
            {t.admin.dashboard.recentActivity}
          </h2>
          <ButtonLink to="/admin/audit-logs" variant="outline" size="sm">
            <span>{t.admin.dashboard.viewAllLogs}</span>
            <ArrowRight className="rtl-flip h-3.5 w-3.5" aria-hidden="true" />
          </ButtonLink>
        </div>

        {loading || !summary ? (
          <TableSkeleton rows={4} />
        ) : summary.recentActivity.length === 0 ? (
          <EmptyState
            title={t.admin.dashboard.emptyActivity}
            description={t.admin.dashboard.title}
          />
        ) : (
          <Table.Root>
            <Table.Header>
              <Table.Row>
                <Table.Head>{t.admin.dashboard.columns.action}</Table.Head>
                <Table.Head>{t.admin.dashboard.columns.entityType}</Table.Head>
                <Table.Head>{t.admin.dashboard.columns.entityId}</Table.Head>
                <Table.Head>{t.admin.dashboard.columns.timestamp}</Table.Head>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {summary.recentActivity.map((log) => (
                <Table.Row key={log.id}>
                  <Table.Cell>
                    <AuditActionBadge action={log.action} />
                  </Table.Cell>
                  <Table.Cell className="font-medium">
                    {t.admin.auditLogs.entities[log.entityType]}
                  </Table.Cell>
                  <Table.Cell dir="ltr" className="font-mono text-xs text-[var(--text-muted)] text-start">
                    {log.entityId ?? '—'}
                  </Table.Cell>
                  <Table.Cell className="text-xs text-[var(--text-secondary)]">
                    {formatDateDisplay(log.createdAt, lang)}
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Root>
        )}
      </div>
    </div>
  )
}
