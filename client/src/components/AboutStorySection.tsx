type AboutStorySectionProps = {
  label: string
  title: string
  paragraphs: string[]
  variant?: 'default' | 'muted'
}

export default function AboutStorySection({
  label,
  title,
  paragraphs,
  variant = 'default',
}: AboutStorySectionProps) {
  const isMuted = variant === 'muted'

  return (
    <section
      className={`py-20 sm:py-24 ${isMuted ? 'border-y border-white/5 bg-white/[0.02]' : ''}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-400">
                {label}
              </span>
              <span className="hidden h-px flex-1 bg-gradient-to-r from-brand-500/50 to-transparent sm:block" />
            </div>

            <h2 className="mt-6 text-balance text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.35rem] lg:leading-[1.2]">
              {title}
            </h2>

            <div className="mt-8 hidden lg:flex items-center gap-3 text-brand-500/40">
              <span className="h-px w-12 bg-brand-500/50" />
              <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
              <span className="h-px flex-1 max-w-[120px] bg-gradient-to-r from-brand-500/30 to-transparent" />
            </div>
          </div>

          <div
            className={`lg:col-span-7 lg:border-s lg:ps-10 ${
              isMuted ? 'border-white/10' : 'border-brand-500/20'
            }`}
          >
            <div className="space-y-5 text-base leading-relaxed sm:text-[1.05rem] sm:leading-8">
              {paragraphs.map((paragraph, index) => (
                <p
                  key={paragraph.slice(0, 48)}
                  className={
                    index === 0
                      ? 'text-slate-300'
                      : 'text-slate-400'
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
