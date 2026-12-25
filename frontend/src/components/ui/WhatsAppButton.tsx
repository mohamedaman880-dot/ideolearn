import { MessageCircle } from 'lucide-react'
import { getButtonClasses, type ButtonSize } from '@/components/ui/Button'
import { useCms } from '@/context/CmsContext'
import { useLanguage } from '@/context/LanguageContext'
import { buildWhatsAppUrl } from '@/lib/utils'

interface WhatsAppButtonProps {
  message?: string
  label?: string
  size?: ButtonSize
  variant?: 'whatsapp' | 'accent' | 'outline'
  className?: string
}

export function WhatsAppButton({
  message,
  label,
  size = 'md',
  variant = 'whatsapp',
  className,
}: WhatsAppButtonProps) {
  const { siteSettings } = useCms()
  const { lang, t } = useLanguage()

  const defaultMsg =
    lang === 'ar'
      ? 'مرحباً ايديو ليرن، اطلعت على البرامج وشروط القبول في الموقع وأرغب في بدء إجراءات القبول في رواندا.'
      : 'Hello IdeoLearn, I reviewed the programs and admission requirements on the website and would like to start the admission process in Rwanda.'

  const href = buildWhatsAppUrl(siteSettings.whatsappNumber, message ?? defaultMsg)

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={getButtonClasses(variant, size, className)}
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{label ?? t.nav.whatsappCta}</span>
    </a>
  )
}
