'use client'

import { Star } from 'lucide-react'
import { SectionHeader, FadeUp, LineReveal } from '@/components/ui/reveal'

const testimonials = [
  {
    name: 'Alex Chen',
    role: 'CTO at TechStart',
    initials: 'AC',
    quote:
      'Ibrahim delivered our MVP in record time. His AI integration expertise transformed our product from a simple tool into an intelligent platform that our users love. The attention to UX and performance was exceptional.',
    featured: true,
  },
  {
    name: 'Sarah Johnson',
    role: 'Founder, CreativeFlow',
    initials: 'SJ',
    quote:
      'Working with Ibrahim was seamless. He understood our vision immediately and built exactly what we needed. Communication was clear throughout the entire project.',
  },
  {
    name: 'Michael Okonkwo',
    role: 'Product Manager, FinBank',
    initials: 'MO',
    quote:
      'The attention to detail and code quality exceeded our expectations. Highly recommend for any serious project that requires both technical skill and creative thinking.',
  },
]

const stats = [
  { value: '100%', label: 'Satisfaction' },
  { value: '15+', label: 'Projects delivered' },
  { value: '5.0', label: 'Average rating', hasStars: true },
]

export function Testimonials() {
  const featured = testimonials.find((t) => t.featured)
  const others = testimonials.filter((t) => !t.featured)

  return (
    <section id="testimonials" className="relative py-20 md:py-32 overflow-hidden bg-canvas">
      <div className="max-w-[1600px] mx-auto px-5 md:px-10">
        <SectionHeader index="04" label="Testimonials" className="mb-12 md:mb-20" />

        <h2 className="display display-lg text-ink mb-14 md:mb-20">
          <LineReveal>KIND WORDS</LineReveal>
          <LineReveal delay={0.1}>
            <span>
              FROM <span className="serif-accent normal-case font-normal text-brand">clients</span>
            </span>
          </LineReveal>
        </h2>

        {/* Featured quote — full bleed editorial */}
        <FadeUp className="relative mb-16 md:mb-24">
          <span
            aria-hidden="true"
            className="absolute -top-10 -left-2 md:-left-6 serif-accent text-[140px] md:text-[220px] leading-none text-brand/15 select-none pointer-events-none"
          >
            &ldquo;
          </span>
          <blockquote className="relative max-w-4xl mx-auto text-center">
            <p className="serif-accent text-2xl md:text-4xl text-ink/90 leading-snug">
              {featured?.quote}
            </p>
            <footer className="mt-8 flex items-center justify-center gap-4">
              <span className="w-12 h-12 rounded-full bg-brand text-white font-display font-semibold flex items-center justify-center">
                {featured?.initials}
              </span>
              <span className="text-left">
                <span className="block font-display font-semibold text-ink">{featured?.name}</span>
                <span className="block text-sm text-ink/50">{featured?.role}</span>
              </span>
            </footer>
          </blockquote>
        </FadeUp>

        {/* Secondary quotes + stats */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-10 md:gap-6 border-t border-line pt-10 md:pt-14">
          {others.map((t, i) => (
            <FadeUp key={t.name} delay={i * 0.1} className="md:col-span-4">
              <figure className="h-full flex flex-col pr-0 md:pr-8 md:border-r border-line">
                <blockquote className="text-ink/65 leading-relaxed flex-grow">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="w-10 h-10 rounded-full border border-line text-ink/80 text-sm font-semibold flex items-center justify-center">
                    {t.initials}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-ink">{t.name}</span>
                    <span className="block text-xs text-ink/50">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </FadeUp>
          ))}

          {/* Stats column */}
          <FadeUp delay={0.2} className="md:col-span-4">
            <div className="h-full flex flex-row md:flex-col justify-between gap-6">
              {stats.map((stat) => (
                <div key={stat.label}>
                  {stat.hasStars && (
                    <div className="flex gap-0.5 mb-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-brand text-brand" />
                      ))}
                    </div>
                  )}
                  <p className="display text-3xl md:text-4xl text-ink">{stat.value}</p>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-ink/40 mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
