'use client'

import { motion, useReducedMotion } from 'framer-motion'
import Image from 'next/image'
import { MapPin, BadgeCheck, ArrowUpRight } from 'lucide-react'
import { SectionHeader, FadeUp, LineReveal } from '@/components/ui/reveal'
import { Marquee } from '@/components/ui/marquee'

const techStack = [
  'Next.js',
  'React',
  'TypeScript',
  'Node.js',
  'Python',
  'PostgreSQL',
  'Supabase',
  'Tailwind',
  'Claude AI',
  'OpenAI',
]

const stats = [
  { value: '05+', label: 'Years coding' },
  { value: '20+', label: 'Projects built' },
  { value: '10+', label: 'AI integrations' },
]

const currentProjects = [
  {
    name: 'TaskRite',
    description: 'AI-powered task management with 9 specialized agents',
    href: '/projects/taskrite',
  },
  {
    name: 'RentRight',
    description: 'Property rental marketplace for Nigeria',
    href: '/projects/rentright',
  },
]

export function About() {
  const reduce = useReducedMotion()

  return (
    <section id="about" className="relative py-20 md:py-32 overflow-hidden bg-canvas">
      <div className="max-w-[1600px] mx-auto px-5 md:px-10">
        <SectionHeader index="01" label="About" className="mb-12 md:mb-20" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Left — sticky statement */}
          <div className="lg:col-span-7">
            <div className="lg:sticky lg:top-28">
              <h2 className="display display-lg text-ink mb-8">
                <LineReveal>THE BUILDER</LineReveal>
                <LineReveal delay={0.1}>
                  <span>
                    BEHIND <span className="serif-accent normal-case font-normal text-brand">the code</span>
                  </span>
                </LineReveal>
              </h2>

              <FadeUp delay={0.2} className="max-w-xl">
                <p className="text-lg md:text-xl text-ink/70 leading-relaxed">
                  I&apos;m a builder who moves fast. I specialize in creating{' '}
                  <span className="text-brand font-medium">AI-powered web applications</span>{' '}
                  that deliver tangible value — shipped in weeks, not quarters.
                </p>
                <p className="mt-6 serif-accent text-xl text-ink/50">
                  &ldquo;Ship fast, iterate quickly, build things people actually want to
                  use.&rdquo;
                </p>
              </FadeUp>

              {/* Identity strip */}
              <FadeUp delay={0.3} className="mt-10 flex items-center gap-4">
                <div className="relative">
                  <div className="absolute inset-[-3px] rounded-full bg-gradient-conic animate-spin-slow" />
                  <div className="relative w-16 h-16 rounded-full border-2 border-canvas overflow-hidden bg-elevated">
                    <Image
                      src="/images/profile-cartoon.png"
                      alt="Ibrahim Lawal"
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                </div>
                <div>
                  <p className="font-display font-semibold text-ink flex items-center gap-1.5">
                    Ibrahim Lawal
                    <BadgeCheck className="w-4 h-4 text-emerald-500 fill-emerald-500/20" />
                  </p>
                  <p className="text-sm text-ink/50 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    Lagos, Nigeria — working worldwide
                  </p>
                </div>
              </FadeUp>
            </div>
          </div>

          {/* Right — stats, current builds */}
          <div className="lg:col-span-5 flex flex-col gap-2">
            {/* Big number stats */}
            {stats.map((stat, i) => (
              <FadeUp key={stat.label} delay={i * 0.08}>
                <div className="group flex items-baseline justify-between border-b border-line py-6 md:py-8 hover:border-brand/50 transition-colors duration-500">
                  <span className="display text-5xl md:text-6xl text-ink group-hover:text-brand transition-colors duration-500">
                    {stat.value}
                  </span>
                  <span className="eyebrow text-ink/50">{stat.label}</span>
                </div>
              </FadeUp>
            ))}

            {/* Currently building */}
            <FadeUp delay={0.2} className="mt-8">
              <div className="flex items-center gap-2 mb-5">
                <span className="w-2 h-2 rounded-full bg-brand animate-pulse" />
                <span className="eyebrow text-ink/50">Currently building</span>
              </div>
              <div className="flex flex-col">
                {currentProjects.map((project) => (
                  <motion.a
                    key={project.name}
                    href={project.href}
                    whileHover={reduce ? undefined : { x: 6 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                    className="group flex items-center justify-between gap-4 border-b border-line py-5"
                  >
                    <div>
                      <p className="font-display font-semibold text-ink group-hover:text-brand transition-colors">
                        {project.name}
                      </p>
                      <p className="text-sm text-ink/50 mt-1">{project.description}</p>
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-ink/30 group-hover:text-brand group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                  </motion.a>
                ))}
              </div>
            </FadeUp>
          </div>
        </div>
      </div>

      {/* Tech stack marquee */}
      <FadeUp className="mt-16 md:mt-24 border-y border-line py-4">
        <Marquee duration={35} reverse>
          {techStack.map((tech) => (
            <span key={tech} className="flex items-center shrink-0">
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-ink/50 px-8 whitespace-nowrap">
                {tech}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-brand/60" />
            </span>
          ))}
        </Marquee>
      </FadeUp>
    </section>
  )
}
