import { images } from '../data/images'

type ClientLogoCarouselProps = {
  title: string
}

export default function ClientLogoCarousel({ title }: ClientLogoCarouselProps) {
  const logos = [...images.clientLogos, ...images.clientLogos]

  return (
    <section className="border-y border-white/5 bg-white/[0.02] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-bold text-white">{title}</h2>

        <div className="client-marquee group/marquee relative mt-12 overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 start-0 z-10 w-16 bg-gradient-to-r from-slate-950 to-transparent sm:w-24" />
          <div className="pointer-events-none absolute inset-y-0 end-0 z-10 w-16 bg-gradient-to-l from-slate-950 to-transparent sm:w-24" />

          <div className="client-marquee-track flex w-max gap-6">
            {logos.map((src, index) => (
              <div
                key={`${src}-${index}`}
                className="group/card flex h-24 w-44 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-slate-900/50 p-2 transition-all duration-300 hover:border-brand-400/60 hover:bg-brand-500/10 hover:shadow-lg hover:shadow-brand-500/25"
              >
                <img
                  src={src}
                  alt=""
                  className="max-h-[4.75rem] max-w-[calc(100%-0.25rem)] object-contain opacity-50 grayscale transition-all duration-300 group-hover/card:scale-105 group-hover/card:opacity-100 group-hover/card:grayscale-0"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
