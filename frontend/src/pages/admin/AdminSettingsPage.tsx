import { Save } from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'
import { Alert } from '@/components/ui/Alert'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { FieldWrapper, Input, SwitchToggle, Textarea } from '@/components/ui/FormControls'
import { ErrorState, TableSkeleton } from '@/components/ui/States'
import { useCms } from '@/context/CmsContext'
import { useLanguage } from '@/context/LanguageContext'
import { useToast } from '@/context/ToastContext'
import { ApiError } from '@/lib/api'
import { adminService } from '@/services/adminService'
import { extractValidationFeedback } from '@/services/catalogMappers'
import type { SiteSettings } from '@/types/domain'

const SOCIAL_LABELS = {
  instagram: 'Instagram',
  tiktok: 'TikTok',
  x: 'X',
  linkedin: 'LinkedIn',
  youtube: 'YouTube',
} as const

export function AdminSettingsPage() {
  const { refreshCms } = useCms()
  const { t } = useLanguage()
  const { notify } = useToast()

  const [reloadKey, setReloadKey] = useState(0)
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [settings, setSettings] = useState<SiteSettings | null>(null)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    let active = true
    setLoading(true)
    setLoadError(null)
    adminService
      .getSiteSettings()
      .then((res) => {
        if (active) setSettings(res)
      })
      .catch((err) => {
        if (active) {
          setLoadError(err instanceof ApiError ? err.message : t.admin.nav.settings)
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [reloadKey, t.admin.nav.settings])

  const handleSave = async (e: FormEvent) => {
    e.preventDefault()
    if (!settings) return
    setSaving(true)
    try {
      const updated = await adminService.saveSiteSettings(settings)
      setSettings(updated)
      await refreshCms()
      notify(t.admin.common.savedToast, 'success')
    } catch (err) {
      if (err instanceof ApiError) {
        const { summary } = extractValidationFeedback(err)
        notify(summary || t.admin.common.errSaveFailed, 'error')
      } else {
        notify(t.admin.common.errSaveFailed, 'error')
      }
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <TableSkeleton rows={6} />
  if (loadError || !settings) {
    return (
      <ErrorState
        title={t.common.retry}
        description={loadError ?? t.admin.nav.settings}
        retryLabel={t.common.retry}
        onRetry={() => setReloadKey((k) => k + 1)}
      />
    )
  }

  return (
    <form onSubmit={handleSave} className="space-y-6 text-start">
      <Alert tone="info">{t.admin.settings.placeholderAlert}</Alert>

      <Card className="p-5 sm:p-6">
        <h2 className="mb-4 text-lg font-bold text-[var(--text-primary)]">
          {t.admin.settings.contactHeading}
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FieldWrapper label={t.admin.settings.whatsappNumber}>
            <Input
              dir="ltr"
              value={settings.whatsappNumber}
              onChange={(e) =>
                setSettings((prev) => (prev ? { ...prev, whatsappNumber: e.target.value } : prev))
              }
            />
          </FieldWrapper>
          <FieldWrapper label={t.admin.settings.phonePlaceholder}>
            <Input
              dir="ltr"
              value={settings.phoneNumber}
              onChange={(e) =>
                setSettings((prev) => (prev ? { ...prev, phoneNumber: e.target.value } : prev))
              }
            />
          </FieldWrapper>
          <FieldWrapper label={t.admin.settings.emailPlaceholder}>
            <Input
              dir="ltr"
              type="email"
              value={settings.email}
              onChange={(e) =>
                setSettings((prev) => (prev ? { ...prev, email: e.target.value } : prev))
              }
            />
          </FieldWrapper>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FieldWrapper label={t.admin.settings.addressEn}>
              <Input
                dir="ltr"
                value={settings.addressEn}
                onChange={(e) =>
                  setSettings((prev) => (prev ? { ...prev, addressEn: e.target.value } : prev))
                }
              />
            </FieldWrapper>
            <FieldWrapper label={t.admin.settings.addressAr}>
              <Input
                dir="rtl"
                value={settings.addressAr}
                onChange={(e) =>
                  setSettings((prev) => (prev ? { ...prev, addressAr: e.target.value } : prev))
                }
              />
            </FieldWrapper>
          </div>
        </div>
      </Card>

      <Card className="p-5 sm:p-6">
        <h2 className="mb-4 text-lg font-bold text-[var(--text-primary)]">
          {t.admin.settings.socialHeading}
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {(['instagram', 'tiktok', 'x', 'linkedin', 'youtube'] as const).map((platform) => (
            <FieldWrapper key={platform} label={SOCIAL_LABELS[platform]}>
              <Input
                dir="ltr"
                value={settings.socialLinks[platform]}
                onChange={(e) =>
                  setSettings((prev) =>
                    prev
                      ? {
                          ...prev,
                          socialLinks: { ...prev.socialLinks, [platform]: e.target.value },
                        }
                      : prev
                  )
                }
                placeholder={`https://${platform}.com/...`}
              />
            </FieldWrapper>
          ))}
        </div>
      </Card>

      <Card className="space-y-4 p-5 sm:p-6">
        <h2 className="text-lg font-bold text-[var(--text-primary)]">
          {t.admin.settings.noticesHeading}
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FieldWrapper label={t.admin.settings.accuracyNoticeEn} required>
            <Textarea
              dir="ltr"
              rows={2}
              value={settings.accuracyNoticeEn}
              onChange={(e) =>
                setSettings((prev) => (prev ? { ...prev, accuracyNoticeEn: e.target.value } : prev))
              }
            />
          </FieldWrapper>
          <FieldWrapper label={t.admin.settings.accuracyNoticeAr} required>
            <Textarea
              dir="rtl"
              rows={2}
              value={settings.accuracyNoticeAr}
              onChange={(e) =>
                setSettings((prev) => (prev ? { ...prev, accuracyNoticeAr: e.target.value } : prev))
              }
            />
          </FieldWrapper>
          <FieldWrapper label={t.admin.settings.legalNoticeEn}>
            <Textarea
              dir="ltr"
              rows={2}
              value={settings.legalNoticeEn}
              onChange={(e) =>
                setSettings((prev) => (prev ? { ...prev, legalNoticeEn: e.target.value } : prev))
              }
            />
          </FieldWrapper>
          <FieldWrapper label={t.admin.settings.legalNoticeAr}>
            <Textarea
              dir="rtl"
              rows={2}
              value={settings.legalNoticeAr}
              onChange={(e) =>
                setSettings((prev) => (prev ? { ...prev, legalNoticeAr: e.target.value } : prev))
              }
            />
          </FieldWrapper>
        </div>
      </Card>

      <Card className="space-y-4 p-5 sm:p-6">
        <h2 className="text-lg font-bold text-[var(--text-primary)]">
          {t.admin.settings.featuresHeading}
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <SwitchToggle
            label={t.admin.settings.enableArticles}
            description={t.admin.settings.enableArticlesDesc}
            checked={settings.articlesEnabled}
            onChange={(checked) =>
              setSettings((prev) => (prev ? { ...prev, articlesEnabled: checked } : prev))
            }
          />
          <SwitchToggle
            label={t.admin.settings.enableFaqs}
            description={t.admin.settings.enableFaqsDesc}
            checked={settings.faqsEnabled}
            onChange={(checked) =>
              setSettings((prev) => (prev ? { ...prev, faqsEnabled: checked } : prev))
            }
          />
        </div>
      </Card>

      <div className="flex justify-end">
        <Button type="submit" variant="primary" size="lg" isLoading={saving}>
          <Save className="h-4 w-4" aria-hidden="true" />
          <span>{t.admin.settings.saveSettingsBtn}</span>
        </Button>
      </div>
    </form>
  )
}
