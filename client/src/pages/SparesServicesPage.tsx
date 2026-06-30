import { Link } from 'react-router-dom'
import { useLocalizedContent } from '../hooks/useLocalizedContent'
import { sparesServicesContent } from '../data/pages/sparesServices'
import { images } from '../data/images'
import PageHero from '../components/PageHero'
import { PageClientsSection } from '../components/LetsTalkSection'
import { routes } from '../data/site'

export default function SparesServicesPage() {
  const content = useLocalizedContent(sparesServicesContent)

  return (
    <main>
      <PageHero title={content.pageTitle} />

      <section className="relative overflow-hidden">
        <img
          src={images.servicesBanner}
          alt=""
          className="h-64 w-full object-cover opacity-40 lg:h-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent" />
      </section>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-bold text-white">{content.hero.title}</h2>
          {content.hero.paragraphs.map((p) => (
            <p key={p} className="mt-4 text-slate-400">
              {p}
            </p>
          ))}
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          <Link
            to={routes.spares}
            className="group rounded-2xl border border-white/10 bg-white/[0.03] p-8 transition hover:border-brand-500/40"
          >
            <h3 className="text-2xl font-bold text-white group-hover:text-brand-300">
              {content.spares.title}
            </h3>
            <p className="mt-4 text-slate-400">{content.spares.description}</p>
            <span className="mt-6 inline-block text-sm text-brand-400">Learn more →</span>
          </Link>
          <Link
            to={routes.services}
            className="group rounded-2xl border border-white/10 bg-white/[0.03] p-8 transition hover:border-brand-500/40"
          >
            <h3 className="text-2xl font-bold text-white group-hover:text-brand-300">
              {content.services.title}
            </h3>
            <p className="mt-4 text-slate-400">{content.services.description}</p>
            <span className="mt-6 inline-block text-sm text-brand-400">Learn more →</span>
          </Link>
        </div>

        <p className="mt-16 text-center text-xl font-medium italic text-brand-300">
          {content.tagline}
        </p>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-8">
          <img src={images.flagIndia} alt="India" className="h-10 w-10" />
          <img src={images.flagUae} alt="UAE" className="h-10 w-10" />
          <img src={images.flagCanada} alt="Canada" className="h-10 w-10" />
        </div>
      </div>

      <PageClientsSection />
    </main>
  )
}
