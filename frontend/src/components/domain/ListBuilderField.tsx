import { Plus, X } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/FormControls'
import { useLanguage } from '@/context/LanguageContext'

interface ListBuilderFieldProps {
  label: string
  items: string[]
  onChange: (next: string[]) => void
  placeholder?: string
  dir?: 'ltr' | 'rtl'
  addLabel?: string
}

export function ListBuilderField({
  label,
  items,
  onChange,
  placeholder,
  dir,
  addLabel,
}: ListBuilderFieldProps) {
  const { t } = useLanguage()
  const [draft, setDraft] = useState('')

  const handleAdd = () => {
    const trimmed = draft.trim()
    if (!trimmed) return
    onChange([...items, trimmed])
    setDraft('')
  }

  return (
    <div className="flex flex-col gap-2 text-start">
      <span className="text-sm font-semibold text-[var(--text-primary)]">{label}</span>
      <div className="flex items-center gap-2">
        <Input
          dir={dir}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={placeholder ?? t.common.addItemPlaceholder}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault()
              handleAdd()
            }
          }}
        />
        <Button type="button" variant="outline" size="md" onClick={handleAdd} className="shrink-0">
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>{addLabel ?? t.common.add}</span>
        </Button>
      </div>
      {items.length > 0 ? (
        <ul className="space-y-1.5 pt-1">
          {items.map((item, idx) => (
            <li
              key={`${item}-${idx}`}
              dir={dir}
              className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/60 px-3 py-2 text-sm text-[var(--text-primary)]"
            >
              <span className="flex-1">{item}</span>
              <button
                type="button"
                onClick={() => onChange(items.filter((_, i) => i !== idx))}
                aria-label={`${t.common.removeItem} ${item}`}
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[var(--text-muted)] hover:bg-[var(--bg-surface)] hover:text-[var(--status-danger-text)] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-xs text-[var(--text-muted)]">{t.common.noItemsAdded}</p>
      )}
    </div>
  )
}
