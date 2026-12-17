'use client'

import { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import Link from 'next/link'
import { ArrowUpRight, ArrowRight } from 'lucide-react'
import { SectionHeader, FadeUp, LineReveal } from '@/components/ui/reveal'

const EASE = [0.22, 1, 0.36, 1] as const

const services = [
  {
    id: '01',
    title: 'Business Automation',
    price: 'from $300',
    description:
      'Lead capture, follow-up flows, booking & payment reminders. Google Drive, Sheets, calendar and email workflows that run themselves.',
    tags: ['Lead capture', 'Follow-ups', 'Workflows'],
    href: '/services/local-business-automation',
  },
  {
    id: '02',
    title: 'AI Integration',
    price: 'from $500',
    description:
      'Claude AI & ChatGPT integration, custom chatbots and assistants, intelligent workflow automation built into your product.',
    tags: ['Claude AI', 'Chatbots', 'Automation'],
    href: '/services/ai-integration',
  },
  {
    id: '03',
    title: 'Full-Stack Development',
    price: 'from $1,000',
    description:
      'Next.js & React applications with database design, API development, authentication and cloud deployment. Ongoing support available.',
    tags: ['Next.js', 'APIs', 'Auth', 'Deployment'],
    href: '/services/nextjs-developer-nigeria',
    featured: true,
  },
  {
    id: '04',
    title: 'Rapid Prototyping',
    price: 'from $1,500',
    description:
      'Idea to working MVP in 2–4 weeks. Full design & development on a scalable architecture, ready to put in front of users.',
    tags: ['2–4 weeks', 'Design + build', 'MVP'],
    href: '/services/mvp-development',
  },
]

export function Services() {
  const reduce = useReducedMotion()
  const [active, setActive] = useState<string | null>(null)

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="services" className="relative py-20 md:py-32 overflow-hidden bg-canvas">
      <div className="max-w-[1600px] mx-auto px-5 md:px-10">
        <SectionHeader index="02" label="Services" className="mb-12 md:mb-20" />

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12 md:mb-16">
          <h2 className="display display-lg text-ink">
            <LineReveal>WHAT I CAN</LineReveal>
            <LineReveal delay={0.1}>
              <span>
                BUILD <span className="serif-accent normal-case font-normal text-brand">for you</span>
              </span>
            </LineReveal>
          </h2>
          <FadeUp delay={0.2} className="max-w-sm">
            <p className="text-ink/50 leading-relaxed">
              Clear pricing, no surprises. From local business systems to AI workflows —
              I deliver software that makes operations easier.
            </p>
          </FadeUp>
        </div>

        {/* Service rows */}
        <div className="border-t border-line">
          {services.map((service, i) => {
            const isActive = active === service.id
            return (
              <FadeUp key={service.id} delay={i * 0.05}>
                <div
                  onMouseEnter={() => setActive(service.id)}
                  onMouseLeave={() => setActive(null)}
                  className="relative border-b border-line group"
                >
                  {/* Hover fill */}
                  <motion.div
                    initial={false}
                    animate={{ scaleY: isActive && !reduce ? 1 : 0 }}
                    transition={{ duration: 0.45, ease: EASE }}
                    className="absolute inset-0 bg-ink/[0.04] origin-bottom pointer-events-none"
                  />

                  <Link
                    href={service.href}
                    className="relative grid grid-cols-12 items-center gap-4 py-8 md:py-10 px-1 md:px-4"
                  >
                    {/* Index */}
                    <span className="col-span-2 md:col-span-1 font-mono text-xs text-brand">
                      ({service.id})
                    </span>

                    {/* Title */}
                    <div className="col-span-10 md:col-span-6">
                      <motion.h3
                        animate={{ x: isActive && !reduce ? 16 : 0 }}
                        transition={{ duration: 0.45, ease: EASE }}
                        className="display text-3xl md:text-5xl text-ink group-hover:text-brand transition-colors duration-300 flex items-center gap-3 flex-wrap"
                      >
                        {service.title}
                        {service.featured && (
                          <span className="font-sans font-semibold text-[10px] tracking-[0.2em] uppercase px-3 py-1.5 rounded-full bg-brand text-white align-middle">
                            Popular
                          </span>
                        )}
                      </motion.h3>

                      {/* Expanding description */}
                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.4, ease: EASE }}
                            className="overflow-hidden"
                          >
                            <p className="pt-4 pl-4 max-w-lg text-sm md:text-base text-ink/60 leading-relaxed">
                              {service.description}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Tags */}
                    <div className="hidden md:flex col-span-3 flex-wrap gap-2 justify-start">
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full border border-line text-xs text-ink/50 whitespace-nowrap"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Price + arrow */}
                    <div className="col-span-12 md:col-span-2 flex items-center justify-between md:justify-end gap-4 mt-2 md:mt-0">
                      <span className="font-mono text-sm text-ink/70">{service.price}</span>
                      <span className="w-10 h-10 rounded-full border border-line flex items-center justify-center text-ink/40 group-hover:bg-brand group-hover:border-brand group-hover:text-white transition-all duration-300">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  </Link>
                </div>
              </FadeUp>
            )
          })}
        </div>

        {/* Custom project CTA */}
        <FadeUp delay={0.2} className="mt-10 md:mt-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <p className="serif-accent text-2xl text-ink/70">
            Something custom in mind? <span className="text-brand">Let&apos;s scope it together.</span>
          </p>
          <button
            onClick={scrollToContact}
            className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-ink text-inverse font-medium hover:bg-brand hover:text-white transition-colors duration-300"
          >
            Get in touch
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </FadeUp>
      </div>
    </section>
  )
}
