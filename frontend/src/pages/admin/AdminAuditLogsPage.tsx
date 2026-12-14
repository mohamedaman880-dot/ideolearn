import { ChevronDown, ChevronUp } from 'lucide-react'
import { Fragment, useEffect, useState } from 'react'
import { AuditActionBadge } from '@/components/domain/AdminBadges'
import { Button } from '@/components/ui/Button'
import { Select } from '@/components/ui/FormControls'
import { Pagination } from '@/components/ui/Pagination'
import { EmptyState, ErrorState, TableSkeleton } from '@/components/ui/States'
import { Table } from '@/components/ui/Table'
import { useLanguage } from '@/context/LanguageContext'
import { ApiError } from '@/lib/api'
import { formatDateDisplay } from '@/lib/utils'
import { adminService } from '@/services/adminService'
import type { AuditAction, AuditEntityType, AuditLog } from '@/types/domain'

const ACTION_FILTERS: Array<AuditAction | 'ALL'> = [
  'ALL',
  'CREATE',
  'UPDATE',
  'DELETE',
  'LOGIN',
  'LOGOUT',
]
const ENTITY_FILTERS: Array<AuditEntityType | 'ALL'> = [
  'ALL',
  'university',
  'program',
  'service',
  'article',
  'faq',
  'media',
  'page_section',
  'site_settings',
  'auth',
]

export function AdminAuditLogsPage() {
  const { lang, t } = useLanguage()

  const [actionFilter, setActionFilter] = useState<AuditAction | 'ALL'>('ALL')
  const [entityFilter, setEntityFilter] = useState<AuditEntityType | 'ALL'>('ALL')
  const [page, setPage] = useState(1)
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [reloadKey, setReloadKey] = useState(0)

  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [logs, setLogs] = useState<AuditLog[]>([])
  const [totalPages, setTotalPages] = useState(1)

  useEffect(() => {
    let active = true
    setLoading(true)
    setLoadError(null)
    adminService
      .listAuditLogs({ action: actionFilter, entityType: entityFilter, page, limit: 8 })
      .then((res) => {
        if (!active) return
        setLogs(res.items)
        setTotalPages(res.meta.totalPages)
      })
      .catch((err) => {
        if (active) {
          setLoadError(err instanceof ApiError ? err.message : t.admin.auditLogs.emptyDesc)
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [actionFilter, entityFilter, page, reloadKey, t.admin.auditLogs.emptyDesc])

  return (
    <div className="space-y-6 text-start">
      <div className="flex flex-wrap items-center gap-3">
        <Select
          aria-label={t.admin.auditLogs.filterActionAria}
          value={actionFilter}
          onChange={(e) => {
            setActionFilter(e.target.value as AuditAction | 'ALL')
            setPage(1)
          }}
          className="w-full sm:w-44"
        >
          {ACTION_FILTERS.map((act) => (
            <option key={act} value={act}>
              {act === 'ALL' ? t.admin.auditLogs.allActions : t.admin.auditLogs.actions[act]}
            </option>
          ))}
        </Select>

        <Select
          aria-label={t.admin.auditLogs.filterEntityAria}
          value={entityFilter}
          onChange={(e) => {
            setEntityFilter(e.target.value as AuditEntityType | 'ALL')
            setPage(1)
          }}
          className="w-full sm:w-52"
        >
          {ENTITY_FILTERS.map((ent) => (
            <option key={ent} value={ent}>
              {ent === 'ALL' ? t.admin.auditLogs.allEntities : t.admin.auditLogs.entities[ent]}
            </option>
          ))}
        </Select>
      </div>

      {loading ? (
        <TableSkeleton rows={6} />
      ) : loadError ? (
        <ErrorState
          title={t.common.retry}
          description={loadError}
          retryLabel={t.common.retry}
          onRetry={() => setReloadKey((k) => k + 1)}
        />
      ) : logs.length === 0 ? (
        <EmptyState
          title={t.admin.dashboard.emptyActivity}
          description={t.admin.auditLogs.emptyDesc}
        />
      ) : (
        <>
          <Table.Root>
            <Table.Header>
              <Table.Row>
                <Table.Head>{t.admin.auditLogs.columns.timestamp}</Table.Head>
                <Table.Head>{t.admin.auditLogs.columns.admin}</Table.Head>
                <Table.Head>{t.admin.auditLogs.columns.action}</Table.Head>
                <Table.Head>{t.admin.auditLogs.columns.entityType}</Table.Head>
                <Table.Head>{t.admin.auditLogs.columns.entityId}</Table.Head>
                <Table.Head>{t.admin.auditLogs.columns.details}</Table.Head>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {logs.map((log) => {
                const isExpanded = expandedId === log.id
                return (
                  <Fragment key={log.id}>
                    <Table.Row>
                      <Table.Cell className="text-xs whitespace-nowrap text-[var(--text-secondary)]">
                        {formatDateDisplay(log.createdAt, lang)}
                      </Table.Cell>
                      <Table.Cell dir="ltr" className="text-xs font-medium text-start">
                        {log.adminEmail}
                      </Table.Cell>
                      <Table.Cell>
                        <AuditActionBadge action={log.action} />
                      </Table.Cell>
                      <Table.Cell className="font-medium">
                        {t.admin.auditLogs.entities[log.entityType]}
                      </Table.Cell>
                      <Table.Cell
                        dir="ltr"
                        className="font-mono text-xs text-[var(--text-muted)] text-start"
                      >
                        {log.entityId ?? '—'}
                      </Table.Cell>
                      <Table.Cell>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setExpandedId(isExpanded ? null : log.id)}
                          aria-expanded={isExpanded}
                        >
                          <span>{t.admin.auditLogs.detailsBtn}</span>
                          {isExpanded ? (
                            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                        </Button>
                      </Table.Cell>
                    </Table.Row>
                    {isExpanded ? (
                      <Table.Row className="bg-[var(--bg-subtle)]/50">
                        <Table.Cell colSpan={6}>
                          <pre
                            dir="ltr"
                            className="overflow-x-auto rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 font-mono text-xs text-[var(--text-primary)]"
                          >
                            {JSON.stringify(log.details, null, 2)}
                          </pre>
                        </Table.Cell>
                      </Table.Row>
                    ) : null}
                  </Fragment>
                )
              })}
            </Table.Body>
          </Table.Root>
          <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
        </>
      )}
    </div>
  )
}
