import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { MessageSquare, X } from 'lucide-react'
import ContactForm from './ContactForm'
import { pickLocalized } from '../data/localize'
import { navLabels } from '../data/site'

export default function StickyContactForm() {
  const { i18n } = useTranslation()
  const labels = pickLocalized(navLabels, i18n.language)
  const [open, setOpen] = useState(false)

  return (
    <div className="fixed bottom-4 end-4 z-40 flex flex-col items-end gap-3">
      {open && (
        <aside className="w-[min(100vw-2rem,22rem)] overflow-hidden rounded-2xl border border-white/10 bg-slate-950/95 shadow-2xl shadow-black/40 backdrop-blur-xl">
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
            <h2 className="text-sm font-semibold text-white">{labels.contact}</h2>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
              aria-label="Close contact form"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="max-h-[min(70vh,32rem)] overflow-y-auto p-4">
            <ContactForm compact />
          </div>
        </aside>
      )}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/30 transition hover:bg-brand-500"
        aria-expanded={open}
      >
        <MessageSquare className="h-4 w-4" />
        {labels.contact}
      </button>
    </div>
  )
}
