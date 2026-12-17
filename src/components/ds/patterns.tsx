import Link from 'next/link'
import { ArrowUpRight, Github } from 'lucide-react'
import { Button, Card, Ledger, Period, SectionLabel, Status, Wordmark, cx } from './primitives'
import { AppScreen, RENTRIGHT_APP, RENTRIGHT_WEB, RentRightAppIcon, WebScreen } from './rentright'
import { JourneyRail, type Milestone } from './journey'
import { ThemeSwitch } from './interactive'

/* ── Content (from docs/redesign/positioning-brief.md) ─────────────── */

export const HERO = {
  status: 'Available for new projects',
  place: 'Lagos → worldwide',
  title: ['From idea', 'to App Store'],
  lead: 'You bring the business. We design and build what it runs on: the website, the mobile app and the system behind them, all the way to launch day.',
  proof: 'We built our own first.',
}

export const RENTRIGHT_FACTS = [
  { label: 'Company', value: 'RentRight Africa Technology Ltd' },
  { label: 'Registered', value: '4 Jun 2026 · RC 9592671' },
  { label: 'Web app', value: 'rentright.live', href: 'https://rentright.live' },
  { label: 'iOS app', value: 'App Store · 5.0 rating', href: 'https://apps.apple.com/app/id6803720232' },
  { label: 'Android', value: 'Play Store · in progress' },
  { label: 'Stack', value: 'Next.js · Expo · Supabase · Paystack' },
]

export const RENTRIGHT_JOURNEY: Milestone[] = [
  { when: 'Jan 2026', title: 'First commit', detail: 'Work on the product begins.', state: 'done' },
  { when: 'Jun 2026', title: 'Company registered', detail: 'RentRight Africa Technology Ltd.', state: 'done' },
  { when: 'Web', title: 'rentright.live', detail: 'Open to every landlord and tenant.', state: 'live' },
  { when: 'iOS', title: 'On the App Store', detail: 'Rated 5.0 by its first reviewers.', state: 'live' },
  { when: 'Next', title: 'Android', detail: 'Play Store release in progress.', state: 'next' },
]

export const PACKAGES = [
  {
    index: '01',
    name: 'Launch',
    for: 'Founders testing an idea',
    summary: 'The name, the brand basics and a marketing website that starts collecting interest on day one.',
    includes: ['Naming and brand basics', 'Marketing website', 'Waitlist or lead capture', 'Analytics and SEO setup'],
  },
  {
    index: '02',
    name: 'Product',
    for: 'Founders ready to build',
    summary: 'A real web app your customers sign in to, pay through and rely on, with an admin to run it.',
    includes: ['Web app and dashboard', 'Sign-in and roles', 'Payments and receipts', 'Admin and reporting'],
  },
  {
    index: '03',
    name: 'App',
    for: 'Businesses going mobile',
    summary: 'iOS and Android apps on the same backend as your web app, taken all the way through store review.',
    includes: ['iOS and Android (Expo)', 'Shared backend and data', 'Push notifications', 'App Store and Play Store release'],
  },
  {
    index: '04',
    name: 'Partner',
    for: 'Anyone after launch',
    summary: 'A monthly partnership to keep shipping: new features, fixes, growth tools and product operations.',
    includes: ['Monthly feature cycles', 'Monitoring and fixes', 'Messaging assistants', 'Growth and analytics'],
  },
]

export const PROCESS = [
  { step: 'Discover', detail: 'A short brief and a call. We find the smallest version of the business worth launching.' },
  { step: 'Design', detail: 'Brand basics, the key screens and the data model, agreed before any build starts.' },
  { step: 'Build', detail: 'Weekly releases you can open on your own phone, not a big reveal at the end.' },
  { step: 'Launch', detail: 'Domains, store listings, analytics and the first customers. Launch is part of the job.' },
  { step: 'Partner', detail: 'After launch we keep shipping, or hand everything over with documentation.' },
]

export const OPEN_SOURCE = [
  {
    name: 'LaunchKit',
    summary: 'A free legal document generator: privacy policies, terms of service and 13 more document types in under a minute.',
    tags: ['Next.js', 'TypeScript', 'Open source'],
    live: 'https://launchkit.highbee.dev',
    code: 'https://github.com/highbee808/launchkit',
  },
  {
    name: 'Upvotely',
    summary: 'A feature voting board for product teams. Let your users decide what you build next.',
    tags: ['Next.js', 'Supabase', 'Open source'],
    live: 'https://upvotely.highbee.dev',
    code: 'https://github.com/highbee808/upvotely',
  },
]

/* ── Navigation ───────────────────────────────────────────────────── */

export function SiteNav({ className }: { className?: string }) {
  const links = ['Work', 'Services', 'Process', 'About', 'Blog']
  return (
    <nav className={cx('flex h-16 items-center justify-between gap-6', className)} aria-label="Main">
      <Link href="/" aria-label="Highbee home">
        <Wordmark size="md" />
      </Link>
      <ul className="hidden items-center gap-7 md:flex">
        {links.map((l) => (
          <li key={l}>
            <span className="cursor-pointer text-[14px] text-hb-ink-2 transition-colors hover:text-hb-ink">{l}</span>
          </li>
        ))}
      </ul>
      <div className="flex items-center gap-3">
        <ThemeSwitch className="hidden sm:inline-grid" />
        <Button size="sm">Start a project</Button>
      </div>
    </nav>
  )
}

/* ── Hero ─────────────────────────────────────────────────────────── */

export function Hero({ compact = false }: { compact?: boolean }) {
  return (
    <section className={cx('hb-container relative', compact ? 'py-12 md:py-16' : 'py-16 md:py-24')}>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Status tone="live">{HERO.status}</Status>
        <span className="hb-label">{HERO.place}</span>
      </div>

      <h1 className="hb-display-1 mt-10 md:mt-14">
        <span className="block">{HERO.title[0]}</span>
        <span className="block">
          {HERO.title[1]}
          <Period />
        </span>
      </h1>

      <div className="mt-10 grid items-end gap-12 md:mt-14 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-6">
          <p className="hb-lead max-w-[46ch]">
            {HERO.lead}{' '}
            <span className="font-medium text-hb-ink underline decoration-hb-signal decoration-2 underline-offset-[6px]">
              {HERO.proof}
            </span>
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button size="lg">Start a project</Button>
            <Button size="lg" variant="secondary">
              See RentRight
            </Button>
          </div>
        </div>

        <div className="relative lg:col-span-6">
          <div className="relative ml-auto max-w-[560px]">
            {/* Phones get the app alone; from sm up the web app joins it.
                The web shot is a light/dark pair that follows the theme. */}
            <WebScreen
              screen={RENTRIGHT_WEB.tenantHome}
              sizes="(min-width: 1024px) 460px, 80vw"
              className="mr-[18%] hidden sm:block"
            />
            <div className="relative mx-auto w-[68%] max-w-[260px] sm:absolute sm:-bottom-6 sm:right-0 sm:mx-0 sm:w-[38%] sm:min-w-[150px]">
              <AppScreen screen={RENTRIGHT_APP.home} width={260} preload />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── Case study feature ───────────────────────────────────────────── */

export function CaseStudyFeature() {
  return (
    <section className="hb-container">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-5">
          <SectionLabel index="01">Flagship</SectionLabel>
          <RentRightAppIcon size={64} className="mt-8" />
          <h2 className="hb-display-2 mt-6">
            RentRight
            <Period />
          </h2>
          <p className="hb-lead mt-6 max-w-[42ch]">
            A rent records company we named, registered, designed, built and launched ourselves. One shared record for
            every rental unit, on the web and on iPhone.
          </p>
          <div className="mt-7 flex flex-wrap gap-2">
            <Status tone="live">Live on web</Status>
            <Status tone="live">Live on App Store</Status>
            <Status tone="progress">Android next</Status>
          </div>
          <Ledger rows={RENTRIGHT_FACTS} className="mt-10" />
          <div className="mt-8">
            <Button variant="ghost">Read the case study</Button>
          </div>
        </div>

        <div className="relative lg:col-span-7">
          <div className="relative grid h-full place-items-center overflow-hidden rounded-hb-xl border border-hb-line bg-hb-muted px-6 py-12 md:px-12 md:py-16">
            <div aria-hidden className="hb-grid-lines absolute inset-0 opacity-60" />
            <div className="relative flex w-full items-end justify-center gap-5 md:gap-8">
              <div className="hidden w-[44%] max-w-[250px] -rotate-[4deg] translate-y-6 sm:block">
                <AppScreen screen={RENTRIGHT_APP.maintenance} width={250} />
              </div>
              <div className="w-[60%] max-w-[270px] sm:w-[48%]">
                <AppScreen screen={RENTRIGHT_APP.unit} width={270} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-20 md:mt-24">
        <JourneyRail milestones={RENTRIGHT_JOURNEY} />
      </div>
    </section>
  )
}

/* ── Services ─────────────────────────────────────────────────────── */

export function ServiceCard({ pkg }: { pkg: (typeof PACKAGES)[number] }) {
  return (
    <Card interactive className="group flex h-full flex-col p-7 md:p-8">
      <div className="flex items-center justify-between">
        <span className="hb-label">{pkg.index}</span>
        <ArrowUpRight className="size-5 text-hb-ink-3 transition-[transform,color] duration-300 ease-hb group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-hb-signal" />
      </div>
      <h3 className="hb-h1 mt-14">{pkg.name}</h3>
      <p className="mt-2 text-[14px] text-hb-ink-2">{pkg.for}</p>
      <p className="hb-body mb-8 mt-5 flex-1">{pkg.summary}</p>
      <ul className="space-y-2.5 border-t border-hb-line pt-6">
        {pkg.includes.map((item) => (
          <li key={item} className="flex items-center gap-3 text-[14px] text-hb-ink">
            <span aria-hidden className="h-px w-3 bg-hb-ink-3" />
            {item}
          </li>
        ))}
      </ul>
    </Card>
  )
}

export function ServicesGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {PACKAGES.map((pkg, i) => (
        <div key={pkg.name} className="hb-reveal" style={{ ['--hb-delay' as string]: `${i * 80}ms` }}>
          <ServiceCard pkg={pkg} />
        </div>
      ))}
    </div>
  )
}

/* ── Process ──────────────────────────────────────────────────────── */

export function ProcessSteps() {
  return (
    <ol className="grid border-t border-hb-line md:grid-cols-5">
      {PROCESS.map((p, i) => (
        <li
          key={p.step}
          className="hb-reveal group relative border-b border-hb-line py-8 md:border-b-0 md:border-l md:px-6 md:py-10 md:first:border-l-0 md:first:pl-0"
          style={{ ['--hb-delay' as string]: `${i * 80}ms` }}
        >
          <span className="hb-data text-hb-ink-3">0{i + 1}</span>
          <h3 className="hb-h2 mt-6">{p.step}</h3>
          <p className="hb-small mt-3 max-w-[30ch]">{p.detail}</p>
        </li>
      ))}
    </ol>
  )
}

/* ── Open source ──────────────────────────────────────────────────── */

export function ProjectRow({ project }: { project: (typeof OPEN_SOURCE)[number] }) {
  return (
    <article className="group grid items-start gap-6 border-b border-hb-line py-9 md:grid-cols-12 md:gap-6">
      <div className="md:col-span-4">
        <h3 className="hb-h1">{project.name}</h3>
      </div>
      <div className="md:col-span-5">
        <p className="hb-body">{project.summary}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <span key={t} className="hb-label rounded-full border border-hb-line px-2.5 py-1 !text-[10.5px]">
              {t}
            </span>
          ))}
        </div>
      </div>
      <div className="flex gap-5 md:col-span-3 md:justify-end">
        <Button variant="ghost" href={project.live} external>
          Live
        </Button>
        <a
          href={project.code}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-[14px] font-medium text-hb-ink-2 transition-colors hover:text-hb-ink"
        >
          <Github className="size-4" />
          Code
        </a>
      </div>
    </article>
  )
}

/* ── CTA band ─────────────────────────────────────────────────────── */

export function CtaBand() {
  return (
    <section className="hb-container">
      <div className="relative overflow-hidden rounded-hb-xl bg-hb-ink px-7 py-16 text-hb-on-ink md:px-16 md:py-24">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="font-hb-mono text-[12px] uppercase tracking-[0.06em] opacity-60">Start a project</p>
            <h2 className="hb-display-2 mt-6 !text-hb-on-ink">
              Let&apos;s build yours
              <Period />
            </h2>
            <p className="mt-6 max-w-[44ch] text-[18px] leading-[1.5] opacity-70">
              Tell us what you&apos;re building and where you are with it. We&apos;ll come back with a plan.
            </p>
          </div>
          <div className="lg:col-span-4 lg:flex lg:justify-end">
            {/* Inverted primary: the band flips ink and paper, so the button does too */}
            <Button size="lg" className="hb-btn-inverse">
              Start a project
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── Footer ───────────────────────────────────────────────────────── */

export function SiteFooter() {
  const cols = [
    { title: 'Studio', links: ['Work', 'Services', 'Process', 'About'] },
    { title: 'Writing', links: ['Blog'] },
    { title: 'Contact', links: ['Start a project', 'Email', 'LinkedIn', 'GitHub'] },
  ]
  return (
    <footer className="hb-container pb-10 pt-20">
      <div className="grid gap-12 border-t border-hb-line pt-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <Wordmark size="lg" />
          <p className="hb-small mt-4 max-w-[34ch]">
            A product studio led by Ibrahim Lawal. Websites, mobile apps and the systems behind them.
          </p>
        </div>
        {cols.map((c) => (
          <div key={c.title} className="md:col-span-2">
            <p className="hb-label">{c.title}</p>
            <ul className="mt-4 space-y-2.5">
              {c.links.map((l) => (
                <li key={l} className="text-[14px] text-hb-ink">
                  {l}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-16 flex flex-wrap items-center justify-between gap-4 hb-label">
        <span>© 2026 Highbee · Lagos, Nigeria</span>
        <span className="inline-flex items-center gap-2">
          <span className="hb-dot !size-1.5" /> Built on the Highbee system
        </span>
      </div>
    </footer>
  )
}
