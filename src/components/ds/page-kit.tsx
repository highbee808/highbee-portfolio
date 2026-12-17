import type { ReactNode } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { RevealObserver } from './interactive'
import { SiteHeader } from './site-header'
import { SiteFooter } from './patterns'
import { Ledger, Period, SectionHeader, SectionLabel, cx } from './primitives'
import { Stage } from './rentright-story'

/*
 * The pieces every page past the homepage is built from: the shell, a case
 * study header, sections, numbered points, editorial rows, a screen on its
 * stage and the link to the next case study.
 */

/** Header, main and footer, with reveal-on-scroll for `.hb-reveal`. */
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="hb min-h-screen">
      <RevealObserver />
      <SiteHeader />
      <main id="top">{children}</main>
      <SiteFooter />
    </div>
  )
}

export function BackLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2 hb-label transition-colors hover:text-hb-ink"
    >
      <ArrowLeft className="size-3.5 transition-transform duration-300 ease-hb group-hover:-translate-x-0.5" />
      {children}
    </Link>
  )
}

/** The top of a case study: what it is, the name, the pitch and the record. */
export function CaseHeader({
  kind,
  title,
  lead,
  icon,
  statuses,
  actions,
  facts,
}: {
  kind: string
  title: string
  lead: ReactNode
  icon?: ReactNode
  statuses?: ReactNode
  actions?: ReactNode
  facts: Array<{ label: string; value: ReactNode; href?: string }>
}) {
  return (
    <header className="hb-container pt-10 md:pt-14">
      <BackLink href="/projects">All work</BackLink>
      <div className="mt-12 grid gap-14 md:mt-16 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-7">
          <SectionLabel>{kind}</SectionLabel>
          {icon ? <div className="mt-9">{icon}</div> : null}
          <h1 className={cx('hb-display-1', icon ? 'mt-6' : 'mt-8')}>
            {title}
            <Period />
          </h1>
          <p className="hb-lead mt-8 max-w-[46ch]">{lead}</p>
          {statuses ? <div className="mt-7 flex flex-wrap gap-2">{statuses}</div> : null}
          {actions ? <div className="mt-9 flex flex-wrap items-center gap-3">{actions}</div> : null}
        </div>
        <div className="lg:col-span-4 lg:col-start-9 lg:self-end">
          <Ledger rows={facts} />
        </div>
      </div>
    </header>
  )
}

/** A numbered section with the standard header. */
export function CaseSection({
  id,
  index,
  label,
  title,
  lead,
  children,
}: {
  id?: string
  index: string
  label: string
  title: string
  lead?: ReactNode
  children?: ReactNode
}) {
  return (
    <section id={id} className="scroll-mt-16 pt-[var(--hb-section)]">
      <div className="hb-container">
        <SectionHeader
          index={index}
          label={label}
          title={
            <>
              {title}
              <Period />
            </>
          }
          lead={lead}
        />
        {children ? <div className="mt-14 md:mt-20">{children}</div> : null}
      </div>
    </section>
  )
}

/** A screen on the tinted stage, bleeding off its bottom edge. */
export function Showcase({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cx('hb-reveal', className)}>
      <Stage className="relative px-4 pt-8 sm:px-10 sm:pt-12 md:px-16 md:pt-16">
        <div className="relative -mb-px">{children}</div>
      </Stage>
    </div>
  )
}

/** Numbered points in columns, divided by hairlines. */
export function Points({
  items,
  className,
}: {
  items: Array<{ title: string; detail: ReactNode; meta?: string }>
  className?: string
}) {
  return (
    <ol
      className={cx(
        'grid border-t border-hb-line md:[grid-template-columns:repeat(var(--n),minmax(0,1fr))]',
        className,
      )}
      style={{ ['--n' as string]: items.length }}
    >
      {items.map((item, i) => (
        <li
          key={item.title}
          className="hb-reveal flex flex-col border-b border-hb-line py-8 md:border-b-0 md:border-l md:px-8 md:py-10 md:first:border-l-0 md:first:pl-0"
          style={{ transitionDelay: `${i * 70}ms` }}
        >
          <span className="hb-data text-hb-ink-3">{String(i + 1).padStart(2, '0')}</span>
          <h3 className="hb-h3 mt-6">{item.title}</h3>
          <p className="hb-body mt-3">{item.detail}</p>
          {item.meta ? <p className="hb-label mt-auto pt-6 normal-case">{item.meta}</p> : null}
        </li>
      ))}
    </ol>
  )
}

/** Editorial rows: a title on the left, the detail on the right. */
export function Rows({
  rows,
  numbered = true,
  className,
}: {
  rows: Array<{ title: string; detail: ReactNode }>
  numbered?: boolean
  className?: string
}) {
  return (
    <ol className={cx('border-t border-hb-line', className)}>
      {rows.map((row, i) => (
        <li
          key={row.title}
          className="hb-reveal grid gap-3 border-b border-hb-line py-7 md:grid-cols-12 md:gap-6 md:py-8"
        >
          {numbered ? (
            <span className="hb-data text-hb-ink-3 md:col-span-1 md:pt-1">{String(i + 1).padStart(2, '0')}</span>
          ) : null}
          <h3 className={cx('hb-h3', numbered ? 'md:col-span-4' : 'md:col-span-5')}>{row.title}</h3>
          <p className="hb-body md:col-span-7">{row.detail}</p>
        </li>
      ))}
    </ol>
  )
}

/** The way on to the next case study. */
export function NextCase({ href, name, summary }: { href: string; name: string; summary: string }) {
  return (
    <section className="pt-[var(--hb-section)]">
      <div className="hb-container">
        <Link
          href={href}
          className="group flex items-end justify-between gap-8 border-t border-hb-line pt-10 md:pt-14"
        >
          <span className="min-w-0">
            <span className="hb-label block">Next case study</span>
            <span className="hb-display-2 mt-5 block transition-colors duration-500 ease-hb group-hover:text-hb-signal">
              {name}
              <Period />
            </span>
            <span className="hb-body mt-4 block max-w-[48ch]">{summary}</span>
          </span>
          <ArrowRight
            strokeWidth={1.25}
            className="size-12 shrink-0 text-hb-signal transition-transform duration-500 ease-hb group-hover:translate-x-2 md:size-16"
          />
        </Link>
      </div>
    </section>
  )
}
