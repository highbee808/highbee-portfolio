'use client'

import { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import Link from 'next/link'
import { ExternalLink, ArrowRight, ArrowUpRight } from 'lucide-react'
import { SectionHeader, FadeUp, LineReveal } from '@/components/ui/reveal'

const EASE = [0.22, 1, 0.36, 1] as const

const projects = [
  {
    id: '01',
    title: 'TaskRite',
    tagline: 'AI-powered task management',
    description:
      'Breaks complex goals into actionable steps with 9 specialized AI agents. 27 database migrations, 50+ components, 100% TypeScript.',
    tech: ['Next.js 15', 'TypeScript', 'Claude AI', 'Supabase'],
    year: '2025',
    link: 'https://trytaskrite.com',
    caseStudy: '/projects/taskrite',
    featured: true,
  },
  {
    id: '02',
    title: 'LaunchKit',
    tagline: 'Legal document generator',
    description:
      'Free legal document generator with Spotify-inspired design. 15 document types, Safari-optimized animations, and PWA support.',
    tech: ['Next.js 14', 'TypeScript', 'Framer Motion', 'Tailwind'],
    year: '2024',
    link: 'https://launchkit.highbee.dev',
    caseStudy: '/projects/launchkit',
  },
  {
    id: '03',
    title: 'Upvotely',
    tagline: 'Premium feature voting',
    description:
      'Editorial-inspired feature voting platform with real-time updates, theme support, and polished micro-interactions.',
    tech: ['Next.js 14', 'Supabase', 'Framer Motion', 'Radix UI'],
    year: '2024',
    link: 'https://upvotely.highbee.dev',
    caseStudy: '/projects/upvotely',
  },
  {
    id: '04',
    title: 'RentRight',
    tagline: 'Property rentals for Nigeria',
    description:
      'Digital marketplace connecting landlords and tenants with digital receipts, rent tracking, and secure messaging.',
    tech: ['Next.js 16', 'Supabase', 'Paystack', 'PWA'],
    year: '2025',
    link: 'https://rentrightng.vercel.app',
    caseStudy: '/projects/rentright',
  },
  {
    id: '05',
    title: 'Portfolio Site',
    tagline: 'AI-enhanced portfolio',
    description:
      'This website — featuring an intelligent chat assistant powered by Claude that can answer questions about my work.',
    tech: ['Next.js 16', 'Claude AI', 'Framer Motion', 'Tailwind'],
    year: '2026',
    link: 'https://highbee.dev',
  },
]

const stats = [
  { value: '05', label: 'Live projects' },
  { value: '100%', label: 'TypeScript' },
  { value: '03', label: 'AI-powered' },
]

export default function ProjectsClient() {
  const reduce = useReducedMotion()
  const [active, setActive] = useState<string | null>(null)

  return (
    <main className="min-h-screen bg-canvas pt-24 md:pt-32 pb-0">
      <div className="max-w-[1600px] mx-auto px-5 md:px-10">
        <SectionHeader index="—" label="Portfolio" className="mb-10 md:mb-16" />

        {/* Page hero */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14 md:mb-24">
          <h1 className="display text-ink">
            <LineReveal>
              <span className="display-xl block">SELECTED</span>
            </LineReveal>
            <LineReveal delay={0.12}>
              <span className="display-xl block">
                WORK<span className="text-brand">.</span>
              </span>
            </LineReveal>
          </h1>

          <FadeUp delay={0.3} className="max-w-sm">
            <p className="serif-accent text-2xl text-ink/70 mb-6">
              Products designed, built & <span className="text-brand">shipped</span>.
            </p>
            <div className="flex gap-10">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="display text-3xl text-ink">{stat.value}</p>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-ink/40 mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>

        {/* Project index rows */}
        <div className="border-t border-line">
          {projects.map((project, i) => {
            const isActive = active === project.id
            return (
              <FadeUp key={project.id} delay={i * 0.04}>
                <div
                  onMouseEnter={() => setActive(project.id)}
                  onMouseLeave={() => setActive(null)}
                  className="relative border-b border-line group"
                >
                  <motion.div
                    initial={false}
                    animate={{ scaleY: isActive && !reduce ? 1 : 0 }}
                    transition={{ duration: 0.45, ease: EASE }}
                    className="absolute inset-0 bg-ink/[0.04] origin-bottom pointer-events-none"
                  />

                  <div className="relative grid grid-cols-12 items-baseline gap-3 md:gap-6 py-8 md:py-12 px-1 md:px-4">
                    {/* Index */}
                    <span className="col-span-2 md:col-span-1 font-mono text-xs text-brand">
                      ({project.id})
                    </span>

                    {/* Title + expanding detail */}
                    <div className="col-span-10 md:col-span-5">
                      <Link href={project.caseStudy ?? project.link} className="block w-fit">
                        <motion.h2
                          animate={{ x: isActive && !reduce ? 14 : 0 }}
                          transition={{ duration: 0.45, ease: EASE }}
                          className="display text-3xl md:text-5xl text-ink group-hover:text-brand transition-colors duration-300 flex items-center gap-3 flex-wrap"
                        >
                          {project.title.toUpperCase()}
                          {project.featured && (
                            <span className="font-sans font-semibold text-[10px] tracking-[0.2em] uppercase px-3 py-1.5 rounded-full bg-brand text-white">
                              Featured
                            </span>
                          )}
                        </motion.h2>
                      </Link>
                      <p className="mt-2 text-sm text-ink/50">{project.tagline}</p>

                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.4, ease: EASE }}
                            className="overflow-hidden"
                          >
                            <p className="pt-4 max-w-md text-sm md:text-base text-ink/60 leading-relaxed">
                              {project.description}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Tech */}
                    <div className="hidden md:flex col-span-3 flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1 rounded-full border border-line text-xs text-ink/50 whitespace-nowrap"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Year */}
                    <span className="hidden md:block col-span-1 font-mono text-xs text-ink/40">
                      {project.year}
                    </span>

                    {/* Links */}
                    <div className="col-span-12 md:col-span-2 flex items-center justify-between md:justify-end gap-4 mt-3 md:mt-0">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm text-ink/60 hover:text-brand transition-colors link-underline"
                      >
                        Live <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                      {project.caseStudy && (
                        <Link
                          href={project.caseStudy}
                          className="w-10 h-10 rounded-full border border-line flex items-center justify-center text-ink/40 group-hover:bg-brand group-hover:border-brand group-hover:text-white transition-all duration-300"
                          aria-label={`${project.title} case study`}
                        >
                          <ArrowUpRight className="w-4 h-4" />
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </FadeUp>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <FadeUp className="py-16 md:py-24 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <p className="serif-accent text-2xl md:text-3xl text-ink/70">
            Like what you see? <span className="text-brand">Let&apos;s build yours.</span>
          </p>
          <Link
            href="/#contact"
            className="group inline-flex items-center gap-2 px-7 py-4 rounded-full bg-ink text-inverse font-medium hover:bg-brand hover:text-white transition-colors duration-300"
          >
            Get in touch
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </FadeUp>
      </div>
    </main>
  )
}
