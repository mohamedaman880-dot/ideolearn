import { RotateCcw, Save } from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'
import { Alert } from '@/components/ui/Alert'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { FieldWrapper, Input, SwitchToggle, Textarea } from '@/components/ui/FormControls'
import { TableSkeleton } from '@/components/ui/States'
import { useCms } from '@/context/CmsContext'
import { useLanguage } from '@/context/LanguageContext'
import { useToast } from '@/context/ToastContext'
import { adminService } from '@/services/adminService'
import { resetMockDb } from '@/services/mockDatabase'
import type { SiteSettings } from '@/types/domain'

const SOCIAL_LABELS = {
  instagram: 'Instagram',
  tiktok: 'TikTok',
  x: 'X',
  linkedin: 'LinkedIn',
  youtube: 'YouTube',
} as const

export function AdminSettingsPage() {
  const { dbRevision } = useCms()
  const { t } = useLanguage()
  const { notify } = useToast()

  const [loading, setLoading] = useState(true)
  const [settings, setSettings] = useState<SiteSettings | null>(null)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    let active = true
    setLoading(true)
    adminService
      .getSiteSettings()
      .then((res) => {
        if (active) setSettings(res)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [dbRevision])

  const handleSave = async (e: FormEvent) => {
    e.preventDefault()
    if (!settings) return
    setSaving(true)
    try {
      await adminService.saveSiteSettings(settings)
      notify(t.admin.common.savedToast, 'success')
    } finally {
      setSaving(false)
    }
  }

  const handleResetDemo = () => {
    resetMockDb()
    notify(t.admin.settings.resetDemoToast, 'info')
  }

  if (loading || !settings) return <TableSkeleton rows={6} />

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
          {t.admin.settings.announcementHeading}
        </h2>
        <SwitchToggle
          label={t.admin.settings.announcementToggle}
          description={t.admin.settings.announcementDesc}
          checked={settings.announcementEnabled}
          onChange={(checked) =>
            setSettings((prev) => (prev ? { ...prev, announcementEnabled: checked } : prev))
          }
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FieldWrapper label={t.admin.settings.noticeEn}>
            <Textarea
              dir="ltr"
              rows={2}
              value={settings.announcementEn}
              onChange={(e) =>
                setSettings((prev) => (prev ? { ...prev, announcementEn: e.target.value } : prev))
              }
            />
          </FieldWrapper>
          <FieldWrapper label={t.admin.settings.noticeAr}>
            <Textarea
              dir="rtl"
              rows={2}
              value={settings.announcementAr}
              onChange={(e) =>
                setSettings((prev) => (prev ? { ...prev, announcementAr: e.target.value } : prev))
              }
            />
          </FieldWrapper>
        </div>
        <FieldWrapper label={t.admin.settings.optionalLink}>
          <Input
            dir="ltr"
            value={settings.announcementLink}
            onChange={(e) =>
              setSettings((prev) => (prev ? { ...prev, announcementLink: e.target.value } : prev))
            }
            placeholder="/programs"
          />
        </FieldWrapper>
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

      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button type="button" variant="outline" size="md" onClick={handleResetDemo}>
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>{t.admin.settings.resetDemoBtn}</span>
        </Button>
        <Button type="submit" variant="primary" size="lg" isLoading={saving}>
          <Save className="h-4 w-4" aria-hidden="true" />
          <span>{t.admin.settings.saveSettingsBtn}</span>
        </Button>
      </div>
    </form>
  )
}
