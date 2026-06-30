import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import ClientLogoCarousel from './ClientLogoCarousel'
import { pickLocalized } from '../data/localize'
import { clientsSection, letsTalkSection } from '../data/site'

type LetsTalkSectionProps = {
  children: ReactNode
  className?: string
  title?: string
}

export function PageClientsSection() {
  const { i18n } = useTranslation()
  const clients = pickLocalized(clientsSection, i18n.language)
  return <ClientLogoCarousel title={clients.title} />
}

export default function LetsTalkSection({
  children,
  className = 'py-20',
  title,
}: LetsTalkSectionProps) {
  const { i18n } = useTranslation()
  const label = pickLocalized(letsTalkSection, i18n.language)

  return (
    <>
      <PageClientsSection />
      <section className={className}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white">{title ?? label.title}</h2>
          {children}
        </div>
      </section>
    </>
  )
}
