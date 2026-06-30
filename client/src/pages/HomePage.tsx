import { Factory, Settings, Gauge, ShieldCheck } from 'lucide-react'
import { useLocalizedContent } from '../hooks/useLocalizedContent'
import { homeContent } from '../data/pages/home'
import { images } from '../data/images'
import HeroSlider from '../components/HeroSlider'
import { PageClientsSection } from '../components/LetsTalkSection'

const icons = [Factory, Settings, Gauge, ShieldCheck]

export default function HomePage() {
  const content = useLocalizedContent(homeContent)

  return (
    <main>
      <HeroSlider
        slides={images.heroSlides}
        title={content.hero.title}
        subtitle={content.hero.subtitle}
      />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-brand-400">
              {content.advantages.sectionLabel}
            </span>
            <h2 className="mt-4 text-3xl font-bold text-white">{content.advantages.title}</h2>
            <p className="mt-4 text-lg text-slate-300">{content.advantages.intro}</p>
            <p className="mt-3 text-slate-500">{content.advantages.description}</p>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {content.advantages.items.map((item, i) => {
              const Icon = icons[i]
              return (
                <article
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
                >
                  <div className="mb-4 inline-flex rounded-xl bg-brand-600/15 p-3 text-brand-400">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-400">{item.description}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <PageClientsSection />
    </main>
  )
}
