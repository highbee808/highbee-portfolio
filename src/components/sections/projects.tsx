'use client'

import { motion, useReducedMotion } from 'framer-motion'
import Link from 'next/link'
import { ExternalLink, ArrowRight, ArrowUpRight } from 'lucide-react'
import { SectionHeader, FadeUp, LineReveal } from '@/components/ui/reveal'

const EASE = [0.22, 1, 0.36, 1] as const

const featuredMetrics = [
  { value: '27', label: 'DB migrations' },
  { value: '09', label: 'AI agents' },
  { value: '50+', label: 'Components' },
  { value: '100%', label: 'TypeScript' },
]

const featuredTech = ['Next.js 15', 'TypeScript', 'Claude AI', 'Supabase', 'Tailwind']

const otherProjects = [
  {
    index: '02',
    title: 'LaunchKit',
    description:
      'Free legal document generator with Spotify-inspired design. 15 document types, Safari-optimized animations, PWA support.',
    tech: ['Next.js 14', 'TypeScript', 'Framer Motion', 'Tailwind'],
    link: 'https://launchkit.highbee.dev',
    caseStudy: '/projects/launchkit',
  },
  {
    index: '03',
    title: 'Upvotely',
    description:
      'Premium feature voting platform with editorial design. Real-time voting, theme support, and polished animations.',
    tech: ['Next.js 14', 'Supabase', 'Framer Motion', 'Radix UI'],
    link: 'https://upvotely.highbee.dev',
    caseStudy: '/projects/upvotely',
  },
]

function BrowserMock() {
  return (
    <div className="rounded-xl bg-elevated border border-line overflow-hidden shadow-2xl shadow-black/10">
      <div className="flex items-center gap-2 px-3 py-2.5 border-b border-line">
        <div className="w-2.5 h-2.5 rounded-full bg-brand/80" />
        <div className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
        <span className="ml-3 font-mono text-[10px] text-ink/40">trytaskrite.com</span>
      </div>
      <div className="p-3 space-y-2">
        <div className="flex items-center gap-3 p-2.5 rounded-lg bg-ink/[0.04]">
          <div className="w-4 h-4 rounded bg-emerald-500/60 flex items-center justify-center">
            <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <div className="flex-1 h-2.5 rounded bg-ink/15 w-3/4" />
          <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-500 text-[9px]">
            Done
          </span>
        </div>
        <div className="flex items-center gap-3 p-2.5 rounded-lg bg-ink/[0.04]">
          <div className="w-4 h-4 rounded border-2 border-ink/20" />
          <div className="flex-1 h-2.5 rounded bg-ink/15 w-1/2" />
          <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-500 text-[9px]">
            In Progress
          </span>
        </div>
        <div className="flex items-center gap-3 p-2.5 rounded-lg bg-ink/[0.04]">
          <div className="w-4 h-4 rounded border-2 border-ink/20" />
          <div className="flex-1 h-2.5 rounded bg-ink/15 w-2/3" />
          <span className="px-2 py-0.5 rounded-full bg-brand/20 text-brand text-[9px]">
            AI Suggested
          </span>
        </div>
      </div>
    </div>
  )
}

export function Projects() {
  const reduce = useReducedMotion()

  return (
    <section id="projects" className="relative py-20 md:py-32 overflow-hidden bg-canvas">
      <div className="max-w-[1600px] mx-auto px-5 md:px-10">
        <SectionHeader index="03" label="Selected Work" className="mb-12 md:mb-20" />

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14 md:mb-20">
          <h2 className="display display-lg text-ink">
            <LineReveal>SELECTED</LineReveal>
            <LineReveal delay={0.1}>
              <span>
                WORK <span className="serif-accent normal-case font-normal text-brand">&apos;24—26</span>
              </span>
            </LineReveal>
          </h2>
          <FadeUp delay={0.2}>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 text-ink/60 hover:text-ink transition-colors link-underline"
            >
              All projects
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </FadeUp>
        </div>

        {/* Featured — TaskRite */}
        <FadeUp>
          <div className="group relative rounded-3xl border border-line overflow-hidden mb-6 hover:border-brand/40 transition-colors duration-500">
            <div className="absolute top-[-30%] right-[-10%] w-[500px] h-[500px] rounded-full bg-brand/10 blur-[120px] pointer-events-none" />

            <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 p-6 md:p-12">
              {/* Left — copy */}
              <div className="flex flex-col justify-between gap-8">
                <div>
                  <div className="flex items-center gap-4 mb-6">
                    <span className="font-mono text-xs text-brand">(01)</span>
                    <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="text-xs font-medium text-emerald-500">Live</span>
                    </span>
                    <span className="eyebrow text-ink/40">Featured case study</span>
                  </div>

                  <h3 className="display text-5xl md:text-7xl text-ink mb-5 group-hover:text-brand transition-colors duration-500">
                    TASKRITE
                  </h3>
                  <p className="text-ink/60 leading-relaxed max-w-md mb-6">
                    AI-powered task management that breaks complex goals into actionable
                    steps with 9 specialized AI agents.
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {featuredTech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full border border-line text-xs text-ink/50"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href="https://trytaskrite.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/btn inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-ink text-inverse font-medium hover:bg-brand hover:text-white transition-colors duration-300"
                  >
                    View live
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <Link
                    href="/projects/taskrite"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-line text-ink font-medium hover:border-brand hover:text-brand transition-colors duration-300"
                  >
                    Case study
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Right — mock + metrics */}
              <div className="flex flex-col gap-6">
                <motion.div
                  whileHover={reduce ? undefined : { y: -8, rotate: -0.5 }}
                  transition={{ duration: 0.5, ease: EASE }}
                >
                  <BrowserMock />
                </motion.div>

                <div className="grid grid-cols-4 divide-x divide-line border-t border-line pt-5">
                  {featuredMetrics.map((metric) => (
                    <div key={metric.label} className="px-3 first:pl-0 text-center first:text-left">
                      <p className="display text-2xl md:text-3xl text-ink">{metric.value}</p>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-ink/40 mt-1">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </FadeUp>

        {/* Other projects — editorial rows */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {otherProjects.map((project, i) => (
            <FadeUp key={project.title} delay={i * 0.1}>
              <div className="group relative h-full rounded-3xl border border-line p-6 md:p-10 flex flex-col hover:border-brand/40 transition-colors duration-500 overflow-hidden">
                <div className="absolute bottom-[-40%] right-[-20%] w-[300px] h-[300px] rounded-full bg-brand/[0.06] blur-[90px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                <div className="flex items-center justify-between mb-8">
                  <span className="font-mono text-xs text-brand">({project.index})</span>
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[10px] font-medium text-emerald-500">Live</span>
                  </span>
                </div>

                <h4 className="display text-4xl md:text-5xl text-ink mb-4 group-hover:text-brand transition-colors duration-500">
                  {project.title.toUpperCase()}
                </h4>
                <p className="text-sm md:text-base text-ink/55 leading-relaxed mb-6 flex-grow">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map((t) => (
                    <span key={t} className="px-3 py-1 rounded-full border border-line text-xs text-ink/50">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-6 border-t border-line pt-5">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-ink/70 hover:text-brand transition-colors link-underline"
                  >
                    Visit site <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <Link
                    href={project.caseStudy}
                    className="inline-flex items-center gap-1.5 text-sm text-ink/70 hover:text-brand transition-colors link-underline"
                  >
                    Case study <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
