'use client'

import type { ReactNode, ComponentType } from 'react'
import Link from 'next/link'
import { ExternalLink, ArrowRight, ArrowUpRight } from 'lucide-react'
import { FadeUp, LineReveal, SectionHeader } from '@/components/ui/reveal'

type Icon = ComponentType<{ className?: string }>

/* ── Page shell ───────────────────────────────── */
export function CaseStudyShell({ children }: { children: ReactNode }) {
  return <main className="min-h-screen bg-canvas pt-24 md:pt-32">{children}</main>
}

/* ── Hero ─────────────────────────────────────── */
export function CaseHero({
  title,
  tagline,
  description,
  liveUrl,
  tech,
  stats,
}: {
  title: string
  tagline: string
  description: string
  liveUrl: string
  tech: string[]
  stats: { value: string; label: string }[]
}) {
  return (
    <section className="max-w-[1600px] mx-auto px-5 md:px-10 pb-16 md:pb-24">
      <FadeUp className="flex items-center gap-4 mb-8 md:mb-12">
        <Link href="/projects" className="font-mono text-xs text-ink/50 hover:text-brand transition-colors">
          ← All work
        </Link>
        <span className="h-px flex-1 bg-line" />
        <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-emerald-500">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Live
        </span>
      </FadeUp>

      <h1 className="display text-ink mb-6">
        <LineReveal>
          <span className="display-xl block">{title.toUpperCase()}</span>
        </LineReveal>
      </h1>

      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
        <FadeUp delay={0.2} className="max-w-xl">
          <p className="serif-accent text-2xl md:text-3xl text-brand mb-4">{tagline}</p>
          <p className="text-ink/60 leading-relaxed">{description}</p>
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-7 inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-ink text-inverse font-medium hover:bg-brand hover:text-white transition-colors duration-300"
          >
            Visit live site
            <ExternalLink className="w-4 h-4" />
          </a>
        </FadeUp>

        <FadeUp delay={0.3} className="flex flex-wrap gap-2 lg:max-w-xs lg:justify-end h-fit">
          {tech.map((t) => (
            <span key={t} className="px-3 py-1 rounded-full border border-line text-xs text-ink/55">
              {t}
            </span>
          ))}
        </FadeUp>
      </div>

      {/* Stat strip */}
      <FadeUp delay={0.35}>
        <div className="grid grid-cols-2 md:grid-cols-4 border-t border-line">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`py-6 md:py-8 ${i !== 0 ? 'md:border-l border-line md:pl-6' : ''}`}
            >
              <p className="display text-4xl md:text-5xl text-ink">{s.value}</p>
              <p className="font-mono text-[10px] uppercase tracking-widest text-ink/40 mt-2">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </FadeUp>
    </section>
  )
}

/* ── Section wrapper with numbered editorial header ─ */
export function CaseSection({
  index,
  label,
  title,
  accent,
  intro,
  children,
}: {
  index: string
  label: string
  title: string
  accent?: string
  intro?: string
  children: ReactNode
}) {
  return (
    <section className="max-w-[1600px] mx-auto px-5 md:px-10 py-14 md:py-20 border-t border-line">
      <SectionHeader index={index} label={label} className="mb-8 md:mb-12" />
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 md:mb-14">
        <h2 className="display text-3xl md:text-5xl text-ink max-w-2xl">
          {title}
          {accent && <span className="text-brand"> {accent}</span>}
        </h2>
        {intro && <p className="text-ink/55 leading-relaxed max-w-md">{intro}</p>}
      </div>
      {children}
    </section>
  )
}

/* ── Card grid item ───────────────────────────── */
export function CaseCard({
  icon: Icon,
  title,
  description,
}: {
  icon?: Icon
  title: string
  description: string
}) {
  return (
    <div className="group rounded-3xl border border-line p-6 md:p-8 hover:border-brand/40 hover:bg-ink/[0.03] transition-all duration-300">
      {Icon && (
        <div className="w-12 h-12 rounded-full border border-line flex items-center justify-center mb-6 text-brand transition-colors group-hover:bg-brand group-hover:border-brand group-hover:text-white">
          <Icon className="w-5 h-5" />
        </div>
      )}
      <h3 className="font-display text-lg font-semibold tracking-tight text-ink mb-2">{title}</h3>
      <p className="text-sm text-ink/55 leading-relaxed">{description}</p>
    </div>
  )
}

export function CaseGrid({ cols = 3, children }: { cols?: 2 | 3; children: ReactNode }) {
  return (
    <div className={`grid grid-cols-1 ${cols === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'} gap-4 md:gap-6`}>
      {children}
    </div>
  )
}

/* ── Problem → solution rows ──────────────────── */
export function CaseRows({ rows }: { rows: { problem: string; solution: string }[] }) {
  return (
    <div className="border-t border-line">
      {rows.map((r, i) => (
        <FadeUp key={r.problem} delay={i * 0.05}>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 py-6 md:py-7 border-b border-line items-baseline">
            <span className="md:col-span-1 font-mono text-xs text-brand">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="md:col-span-4 font-display font-semibold text-lg text-ink">{r.problem}</h3>
            <p className="md:col-span-7 text-sm text-ink/55 leading-relaxed">{r.solution}</p>
          </div>
        </FadeUp>
      ))}
    </div>
  )
}

/* ── Audience / checklist panel ───────────────── */
export function CasePanel({
  icon: Icon,
  title,
  subtitle,
  items,
}: {
  icon: Icon
  title: string
  subtitle: string
  items: string[]
}) {
  return (
    <div className="rounded-3xl border border-line p-6 md:p-8 h-full">
      <div className="flex items-center gap-4 mb-6">
        <div className="w-12 h-12 rounded-full border border-line flex items-center justify-center text-brand">
          <Icon className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-display text-xl font-semibold tracking-tight text-ink">{title}</h3>
          <p className="text-sm text-ink/45">{subtitle}</p>
        </div>
      </div>
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3 text-sm text-ink/65">
            <span className="mt-2 w-1 h-1 rounded-full bg-brand shrink-0" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

/* ── Outcome block ────────────────────────────── */
export function CaseOutcome({
  summary,
  metrics,
}: {
  summary: string
  metrics: { value: string; label: string }[]
}) {
  return (
    <FadeUp>
      <p className="serif-accent text-2xl md:text-3xl text-ink/80 leading-snug max-w-3xl mb-12">
        {summary}
      </p>
      <div className="grid grid-cols-2 md:grid-cols-4 border-t border-line">
        {metrics.map((m, i) => (
          <div key={m.label} className={`py-6 md:py-8 ${i !== 0 ? 'md:border-l border-line md:pl-6' : ''}`}>
            <p className="display text-3xl md:text-5xl text-ink">{m.value}</p>
            <p className="font-mono text-[10px] uppercase tracking-widest text-ink/40 mt-2">{m.label}</p>
          </div>
        ))}
      </div>
    </FadeUp>
  )
}

/* ── Closing CTA ──────────────────────────────── */
export function CaseCTA({
  title,
  description,
  liveUrl,
  liveLabel,
}: {
  title: string
  description: string
  liveUrl: string
  liveLabel: string
}) {
  return (
    <section className="max-w-[1600px] mx-auto px-5 md:px-10 py-16 md:py-28 border-t border-line">
      <FadeUp className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        <div className="max-w-2xl">
          <h2 className="display text-4xl md:text-6xl text-ink mb-5">{title}</h2>
          <p className="text-ink/55 leading-relaxed max-w-md">{description}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-7 py-4 rounded-full border border-line text-ink font-medium hover:border-brand hover:text-brand transition-colors duration-300"
          >
            {liveLabel}
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <Link
            href="/#contact"
            className="group inline-flex items-center gap-2 px-7 py-4 rounded-full bg-ink text-inverse font-medium hover:bg-brand hover:text-white transition-colors duration-300"
          >
            Start a project
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </FadeUp>
    </section>
  )
}
