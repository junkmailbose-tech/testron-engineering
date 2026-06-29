import { Building2, Factory } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import type { Office } from '../data/types'
import { officeKindLabels } from './mapMarkers'

export default function OfficeKindBadge({ office }: { office: Office }) {
  const { i18n } = useTranslation()
  const lang = i18n.language.startsWith('ar') ? 'ar' : 'en'
  const labels = officeKindLabels[lang]
  const isManufacturing = office.kind === 'manufacturing'

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
        isManufacturing
          ? 'bg-amber-500/15 text-amber-400'
          : 'bg-brand-500/15 text-brand-300'
      }`}
    >
      {isManufacturing ? <Factory className="h-3 w-3" /> : <Building2 className="h-3 w-3" />}
      {isManufacturing ? labels.manufacturing : labels.regional}
    </span>
  )
}
