import { Badge } from '@/components/ui/Badge'
import { useLanguage } from '@/context/LanguageContext'
import type { AuditAction, PublishStatus } from '@/types/domain'

export function PublishStatusBadge({ status }: { status: PublishStatus }) {
  const { t } = useLanguage()
  return (
    <Badge tone={status === 'PUBLISHED' ? 'success' : 'warning'}>
      {status === 'PUBLISHED' ? t.common.published : t.common.draft}
    </Badge>
  )
}

export function AuditActionBadge({ action }: { action: AuditAction }) {
  const { t } = useLanguage()
  const tone =
    action === 'CREATE'
      ? 'success'
      : action === 'UPDATE'
        ? 'info'
        : action === 'DELETE'
          ? 'danger'
          : 'gold'
  return <Badge tone={tone}>{t.admin.auditLogs.actions[action]}</Badge>
}
