'use client'

import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { LineReveal, FadeUp } from '@/components/ui/reveal'
import { Marquee } from '@/components/ui/marquee'
import { MagneticButton } from '@/components/ui/magnetic-button'
import { FlowField } from '@/components/ui/flow-field'

const EASE = [0.22, 1, 0.36, 1] as const

const marqueeItems = [
  'AI Integration',
  'Business Automation',
  'Full-Stack Apps',
  'Rapid Prototyping',
  'Next.js',
  'TypeScript',
  'Claude AI',
  'Supabase',
]

export function Hero() {
  const reduce = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const contentY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 120])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col overflow-hidden bg-canvas"
    >
      {/* Generative flow-field — interactive, theme-aware */}
      <FlowField className="absolute inset-0 w-full h-full opacity-70 mobile-performance-hide" />

      {/* Ambient brand glow */}
      <div className="performance-orbs absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[700px] h-[700px] rounded-full bg-brand/10 blur-[120px]" />
        <div className="absolute bottom-[10%] left-[-15%] w-[500px] h-[500px] rounded-full bg-ink/5 blur-[100px]" />
      </div>

      {/* Vertical rule lines — editorial grid hint */}
      <div className="absolute inset-0 pointer-events-none hidden lg:flex justify-between max-w-[1600px] mx-auto px-10 left-0 right-0 opacity-60">
        <span className="w-px h-full bg-line" />
        <span className="w-px h-full bg-line" />
        <span className="w-px h-full bg-line" />
      </div>

      {/* Main content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 flex-1 flex flex-col justify-center max-w-[1600px] mx-auto w-full px-5 md:px-10 pt-28 pb-10"
      >
        {/* Eyebrow row */}
        <FadeUp delay={0.1} className="flex items-center gap-4 mb-8 md:mb-12">
          <span className="font-mono text-xs text-brand">v.2026</span>
          <span className="h-px w-12 bg-line" />
          <span className="eyebrow text-ink/60">
            Ibrahim Lawal — Full-Stack Developer & AI Specialist
          </span>
        </FadeUp>

        {/* Massive headline */}
        <h1 className="display text-ink mb-8 md:mb-10">
          <LineReveal delay={0.2}>
            <span className="display-xl block">I BUILD</span>
          </LineReveal>
          <LineReveal delay={0.32}>
            <span className="display-xl block">
              <span className="text-outline">AI-POWERED</span>
            </span>
          </LineReveal>
          <LineReveal delay={0.44}>
            <span className="display-xl block">
              PRODUCTS<span className="text-brand">.</span>
            </span>
          </LineReveal>
        </h1>

        {/* Sub statement + CTAs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <FadeUp delay={0.6} className="max-w-md">
            <p className="serif-accent text-2xl md:text-3xl text-ink/80 leading-snug">
              that solve <span className="text-brand">real problems</span> for real
              businesses.
            </p>
            <p className="mt-4 text-sm md:text-base text-ink/50 leading-relaxed">
              From local business automation to full-stack applications — designed,
              built, and shipped fast from Lagos, for the world.
            </p>
          </FadeUp>

          <FadeUp delay={0.72} className="flex flex-wrap items-center gap-3">
            <MagneticButton
              onClick={() => scrollToSection('projects')}
              className="group px-7 py-4 rounded-full bg-ink text-inverse font-medium text-sm md:text-base hover:bg-brand hover:text-white transition-colors duration-300 flex items-center gap-2"
            >
              See my work
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>
            <MagneticButton
              onClick={() => scrollToSection('contact')}
              className="px-7 py-4 rounded-full border border-line text-ink font-medium text-sm md:text-base hover:border-brand hover:text-brand transition-colors duration-300"
            >
              Let&apos;s talk
            </MagneticButton>
          </FadeUp>
        </div>

        {/* Availability + scroll hint */}
        <FadeUp delay={0.85} className="mt-12 md:mt-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-widest text-ink/50">
              Available for new projects
            </span>
          </div>
          <motion.button
            onClick={() => scrollToSection('about')}
            aria-label="Scroll down"
            animate={reduce ? undefined : { y: [0, 6, 0] }}
            transition={reduce ? undefined : { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden md:flex w-10 h-10 rounded-full border border-line items-center justify-center text-ink/50 hover:text-ink hover:border-ink/40 transition-colors"
          >
            <ArrowDown className="w-4 h-4" />
          </motion.button>
        </FadeUp>
      </motion.div>

      {/* Bottom marquee band */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8, ease: EASE }}
        className="relative z-10 border-t border-line py-4 md:py-5"
      >
        <Marquee duration={28}>
          {marqueeItems.map((item) => (
            <span key={item} className="flex items-center shrink-0">
              <span className="font-display font-semibold uppercase tracking-tight text-ink/70 text-sm md:text-base px-6 whitespace-nowrap">
                {item}
              </span>
              <span className="text-brand text-lg leading-none">✦</span>
            </span>
          ))}
        </Marquee>
      </motion.div>
    </section>
  )
}
