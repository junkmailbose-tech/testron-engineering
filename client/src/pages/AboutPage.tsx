import { useLocalizedContent } from '../hooks/useLocalizedContent'
import { aboutContent } from '../data/pages/about'
import PageHero from '../components/PageHero'
import AboutStorySection from '../components/AboutStorySection'
import { PageClientsSection } from '../components/LetsTalkSection'

export default function AboutPage() {
  const content = useLocalizedContent(aboutContent)

  return (
    <main>
      <PageHero title={content.pageTitle} />

      <AboutStorySection
        label={content.welcome.label}
        title={content.welcome.title}
        paragraphs={content.welcome.paragraphs}
      />

      <AboutStorySection
        label={content.aim.label}
        title={content.aim.title}
        paragraphs={content.aim.paragraphs}
        variant="muted"
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {content.values.map((v) => (
              <div
                key={v.title}
                className="rounded-2xl border border-white/10 bg-slate-900/50 p-8 text-center"
              >
                <h3 className="text-xl font-semibold text-white">{v.title}</h3>
                <p className="mt-3 text-slate-400">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/5 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white">{content.offerings.title}</h2>
          <p className="mt-3 max-w-3xl text-slate-400">{content.offerings.subtitle}</p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {content.offerings.items.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
              >
                <h3 className="text-lg font-semibold text-brand-300">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <PageClientsSection />
    </main>
  )
}
