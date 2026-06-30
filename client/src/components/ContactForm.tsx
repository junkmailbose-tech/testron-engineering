import { useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { Send, CheckCircle, AlertCircle } from 'lucide-react'
import { contactFormLabels } from '../data/site'
import { pickLocalized } from '../data/localize'

export default function ContactForm({ compact = false }: { compact?: boolean }) {
  const { i18n } = useTranslation()
  const labels = pickLocalized(contactFormLabels, i18n.language)
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('sending')
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error('Failed')
      setStatus('success')
      form.reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm ${
        compact ? 'border-0 bg-transparent p-0' : 'p-6 sm:p-8'
      }`}
    >
      <div className={`grid gap-5 ${compact ? 'grid-cols-1' : 'sm:grid-cols-2'}`}>
        <Field label={labels.name} name="name" required />
        <Field label={labels.phone} name="phone" required />
        <Field label={labels.email} name="email" type="email" required />
        <Field label={labels.city} name="city" required />
        <div className={compact ? '' : 'sm:col-span-2'}>
          <label htmlFor="country" className="mb-1.5 block text-sm font-medium text-slate-300">
            {labels.country}
          </label>
          <select
            id="country"
            name="country"
            required
            defaultValue=""
            className="w-full rounded-xl border border-white/10 bg-slate-900/50 px-4 py-3 text-sm text-white focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/30"
          >
            <option value="" disabled>
              {labels.country}
            </option>
            <option value="India">India</option>
            <option value="United Arab Emirates">United Arab Emirates</option>
            <option value="Saudi Arabia">Saudi Arabia</option>
            <option value="Canada">Canada</option>
            <option value="United Kingdom">United Kingdom</option>
            <option value="United States">United States</option>
          </select>
        </div>
        <div className={compact ? '' : 'sm:col-span-2'}>
          <Field label={labels.address} name="address" required />
        </div>
        <Field label={labels.subject} name="subject" />
      </div>

      <div className="mt-5">
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-slate-300">
          {labels.message}
        </label>
        <textarea
          id="message"
          name="message"
          rows={compact ? 3 : 5}
          className="w-full rounded-xl border border-white/10 bg-slate-900/50 px-4 py-3 text-sm text-white focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/30"
        />
      </div>

      {status === 'success' && (
        <div className="mt-4 flex items-center gap-2 rounded-lg bg-emerald-500/10 px-4 py-3 text-sm text-emerald-400">
          <CheckCircle className="h-4 w-4 shrink-0" />
          {labels.success}
        </div>
      )}
      {status === 'error' && (
        <div className="mt-4 flex items-center gap-2 rounded-lg bg-red-500/10 px-4 py-3 text-sm text-red-400">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {labels.error}
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/30 hover:bg-brand-500 disabled:opacity-60"
      >
        {status === 'sending' ? labels.sending : labels.submit}
        <Send className="h-4 w-4 rtl:rotate-180" />
      </button>
    </form>
  )
}

function Field({
  label,
  name,
  type = 'text',
  required,
}: {
  label: string
  name: string
  type?: string
  required?: boolean
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-slate-300">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="w-full rounded-xl border border-white/10 bg-slate-900/50 px-4 py-3 text-sm text-white focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/30"
      />
    </div>
  )
}
