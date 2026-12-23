import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Github, MessageCircle } from 'lucide-react'
import { Marquee } from '@/components/ui/marquee'
import { Button, Card, Ledger, Period, SectionLabel, Status, Wordmark, cx } from './primitives'
import { AppScreen, RENTRIGHT_APP, RENTRIGHT_WEB, RentRightAppIcon, WebScreen, type Screen } from './rentright'
import { JourneyRail, type Milestone } from './journey'
import { RentRightStory } from './rentright-story'
import { LAUNCHKIT_SCREENS, UPVOTELY_SCREENS } from './open-source'
import { COSIGN_EXTENSION_URL, COSIGN_SCREENS, COSIGN_URL } from './cosign'
import { TASKRITE_SCREENS, TASKRITE_URL } from './taskrite'
import { ThemeSwitch } from './interactive'
import { NavLinks } from './nav-links'
import { ProcessStepper } from './process-stepper'
import { StartProjectForm } from './start-project'

/* ── Content (from docs/redesign/positioning-brief.md) ─────────────── */

export const HERO = {
  status: 'Available for new projects',
  title: ['From idea', 'to App Store'],
  lead: 'You bring the business. We design and build what it runs on: the website, the mobile app and the system behind them, all the way to launch day.',
  proof: 'We built our own first.',
}

export const PROOF_POINTS = [
  {
    title: "We've done it for ourselves",
    detail:
      'RentRight was named, registered, designed, built, launched and marketed by Highbee. We think like owners, not contractors.',
    evidence: 'RentRight Africa Technology Ltd · RC 9592671',
  },
  {
    title: 'Web and mobile, one team',
    detail:
      'The marketing site, the web app, the iOS app and the backend come from one place, so they share one design and one data model.',
    evidence: 'Next.js · Expo · Supabase',
  },
  {
    title: 'Launch is part of the job',
    detail:
      'App Store submission, analytics, messaging assistants, onboarding and outreach are part of the build, not left for later.',
    evidence: 'Live on the App Store · 5.0 rating',
  },
]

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
  {
    step: 'Discover',
    detail: 'A short brief and a call. We find the smallest version of the business worth launching.',
    gets: ['A short written brief', 'The smallest version worth launching', 'A plan with scope, timeline and price'],
    panel: 'Discover · The brief',
    caption: 'A few lines about the business are enough to start. RentRight began as a name on paper.',
  },
  {
    step: 'Design',
    detail: 'Brand basics, the key screens and the data model, agreed before any build starts.',
    gets: ['Brand basics', 'Key screens in light and dark', 'The data model'],
    panel: 'Design · RentRight, light and dark',
    caption: 'One design across the web app and the iOS app, in both themes.',
  },
  {
    step: 'Build',
    detail: 'Weekly releases you can open on your own phone, not a big reveal at the end.',
    gets: ['A release to try every week', 'Web and mobile on one backend', 'An admin to run it'],
    panel: 'Build · rentright.live',
    caption: 'The web app and the iOS app share one record, so a payment logged on one shows on the other.',
  },
  {
    step: 'Launch',
    detail: 'Domains, store listings, analytics and the first customers. Launch is part of the job.',
    gets: ['Domain and store listings', 'Analytics from day one', 'The first customers'],
    panel: 'Launch · Live today',
    caption: 'A registered company, a live web app and an App Store listing rated 5.0.',
  },
  {
    step: 'Partner',
    detail: 'After launch we keep shipping, or hand everything over with documentation.',
    gets: ['Monthly feature cycles', 'Monitoring and fixes', 'Or a full handover with docs'],
    panel: 'Partner · What’s next',
    caption: 'RentRight keeps shipping after launch. Android is next.',
  },
]

export type Project = {
  name: string
  summary: string
  tags: readonly string[]
  href: string
  live: string
  /** Only for public repos. */
  code?: string
  extension?: string
  screen: Screen
}

/** The apps after RentRight. Their code is private. */
export const PRODUCTS: readonly Project[] = [
  {
    name: 'TaskRite',
    summary: 'Our own AI task manager. Describe what you need to do, and it breaks the work into clear subtasks.',
    tags: ['Next.js', 'Supabase', 'Claude'],
    href: '/projects/taskrite',
    live: TASKRITE_URL,
    screen: TASKRITE_SCREENS.home,
  },
  {
    name: 'CoSign',
    summary:
      'A web app that helps creator groups see who is taking part, with a companion Chrome extension that checks it for them.',
    tags: ['Next.js', 'Supabase', 'Chrome extension'],
    href: '/projects/cosign',
    live: COSIGN_URL,
    extension: COSIGN_EXTENSION_URL,
    screen: COSIGN_SCREENS.home,
  },
]

export const OPEN_SOURCE: readonly Project[] = [
  {
    name: 'LaunchKit',
    summary: 'A free legal document generator. 31 document types, from privacy policies to NDAs, made in the browser with no account.',
    tags: ['Next.js', 'TypeScript', 'Open source'],
    href: '/projects/launchkit',
    live: 'https://launchkit.highbee.dev',
    code: 'https://github.com/highbee808/launchkit',
    screen: LAUNCHKIT_SCREENS.home,
  },
  {
    name: 'Upvotely',
    summary: 'A feature voting board for product teams. Let your users decide what you build next.',
    tags: ['Next.js', 'Supabase', 'Open source'],
    href: '/projects/upvotely',
    live: 'https://upvotely.highbee.dev',
    code: 'https://github.com/highbee808/upvotely',
    screen: UPVOTELY_SCREENS.board,
  },
]

/* ── Navigation ───────────────────────────────────────────────────── */

export const NAV_LINKS = [
  { label: 'Work', href: '/#work' },
  { label: 'Services', href: '/#services' },
  { label: 'Process', href: '/#process' },
  { label: 'Projects', href: '/projects' },
]

export const START_HREF = '/#start'

/** Main navigation. `menu` is the small-screen menu button, when there is one. */
export function SiteNav({ className, menu }: { className?: string; menu?: ReactNode }) {
  return (
    <nav className={cx('flex h-16 items-center justify-between gap-6', className)} aria-label="Main">
      <Link href="/" aria-label="Highbee home">
        <Wordmark size="md" />
      </Link>
      <NavLinks links={NAV_LINKS} className="hidden md:flex" />
      <div className="flex items-center gap-3">
        {/* On small screens the switch lives in the menu */}
        <div className={cx('hidden', menu ? 'md:block' : 'sm:block')}>
          <ThemeSwitch />
        </div>
        <Button size="sm" href={START_HREF}>
          Start a project
        </Button>
        {menu}
      </div>
    </nav>
  )
}

/* ── Hero ─────────────────────────────────────────────────────────── */

export function Hero({ compact = false }: { compact?: boolean }) {
  return (
    <section className={cx('hb-container relative', compact ? 'py-12 md:py-16' : 'py-16 md:py-24')}>
      <Status tone="live">{HERO.status}</Status>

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
            <Link
              href="/#work"
              className="font-medium text-hb-ink underline decoration-hb-signal decoration-2 underline-offset-[6px] transition-colors hover:text-hb-signal"
            >
              {HERO.proof}
            </Link>
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button size="lg" href={START_HREF} className="max-sm:flex-1 max-sm:px-3">
              Start a project
            </Button>
            <WhatsAppButton size="lg" className="max-sm:flex-1 max-sm:px-3" />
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

export function CaseStudyFeature({ index = '01' }: { index?: string }) {
  return (
    <div className="hb-container">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-6">
          <SectionLabel index={index}>Flagship</SectionLabel>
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
        </div>

        <div className="lg:col-span-5 lg:col-start-8 lg:self-end">
          <Ledger rows={RENTRIGHT_FACTS} />
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
            <Button variant="ghost" href="https://rentright.live" external>
              Visit rentright.live
            </Button>
            <Button variant="ghost" href="https://apps.apple.com/app/id6803720232" external>
              Get the iOS app
            </Button>
          </div>
        </div>
      </div>

      <RentRightStory className="mt-20 md:mt-28" />

      <div className="mt-20 md:mt-24">
        <JourneyRail milestones={RENTRIGHT_JOURNEY} />
      </div>
    </div>
  )
}

/* ── Project cards ────────────────────────────────────────────────── */

/** A project under RentRight. The whole card opens the case study. */
export function ProjectCard({ project, as: Heading = 'h3' }: { project: Project; as?: 'h2' | 'h3' }) {
  return (
    <article className="hb-reveal group relative flex flex-col overflow-hidden rounded-hb-xl border border-hb-line bg-hb-muted">
      <div className="relative h-[210px] overflow-hidden sm:h-[300px]">
        <WebScreen
          screen={project.screen}
          url={project.live.replace('https://', '')}
          sizes="(min-width: 640px) 680px, 100vw"
          className="absolute left-6 top-6 w-[calc(100%-1.5rem)] transition-transform duration-700 ease-hb group-hover:-translate-y-1.5 sm:w-[600px] md:left-8 md:top-8 md:w-[680px]"
        />
      </div>
      <div className="flex flex-1 flex-col border-t border-hb-line bg-hb-surface p-6 md:p-8">
        <Heading className="hb-h1">
          <Link
            href={project.href}
            className="transition-colors duration-500 ease-hb after:absolute after:inset-0 after:z-10 group-hover:text-hb-signal"
          >
            {project.name}
          </Link>
        </Heading>
        <p className="hb-body mt-3 max-w-[48ch]">{project.summary}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <span key={t} className="hb-label rounded-full border border-hb-line px-2.5 py-1 !text-[10.5px]">
              {t}
            </span>
          ))}
        </div>
        {/* Above the card link, so these stay their own links */}
        <div className="relative z-20 mt-auto flex flex-wrap gap-x-6 gap-y-3 pt-8">
          <Button variant="ghost" href={project.href}>
            Case study
          </Button>
          <Button variant="ghost" href={project.live} external>
            Live
          </Button>
          {project.extension ? (
            <Button variant="ghost" href={project.extension} external>
              Extension
            </Button>
          ) : null}
          {project.code ? <CodeLink href={project.code} /> : null}
        </div>
      </div>
    </article>
  )
}

/** Two cards to a row from md up, stacked on phones. */
export function ProjectCards({ projects, as }: { projects: readonly Project[]; as?: 'h2' | 'h3' }) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
      {projects.map((project) => (
        <ProjectCard key={project.name} project={project} as={as} />
      ))}
    </div>
  )
}

function CodeLink({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 text-[14px] font-medium text-hb-ink-2 transition-colors hover:text-hb-ink"
    >
      <Github className="size-4" />
      Code
    </a>
  )
}

/* ── Proof points ─────────────────────────────────────────────────── */

export function ProofPoints() {
  return (
    <ol className="grid border-t border-hb-line md:grid-cols-3">
      {PROOF_POINTS.map((p, i) => (
        <li
          key={p.title}
          className="hb-reveal flex flex-col border-b border-hb-line py-9 md:border-b-0 md:border-l md:px-8 md:py-12 md:first:border-l-0 md:first:pl-0"
          style={{ ['--hb-delay' as string]: `${i * 90}ms` }}
        >
          <span className="hb-data text-hb-signal">0{i + 1}</span>
          <h3 className="hb-h1 mt-8 max-w-[14ch]">{p.title}</h3>
          <p className="hb-body mt-4 max-w-[38ch] flex-1">{p.detail}</p>
          <p className="hb-label mt-8 border-t border-hb-line pt-4">{p.evidence}</p>
        </li>
      ))}
    </ol>
  )
}

/* ── Services ─────────────────────────────────────────────────────── */

export function ServiceCard({ pkg }: { pkg: (typeof PACKAGES)[number] }) {
  return (
    <Link
      href={START_HREF}
      className="block h-full rounded-hb-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-hb-signal"
    >
      <ServiceCardBody pkg={pkg} />
    </Link>
  )
}

function ServiceCardBody({ pkg }: { pkg: (typeof PACKAGES)[number] }) {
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

/** A swipe row on phones, where the next card peeks in; a grid from sm up. */
export function ServicesGrid() {
  return (
    <div className="-mx-[var(--hb-gutter)] flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-[var(--hb-gutter)] px-[var(--hb-gutter)] pb-8 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 xl:grid-cols-4">
      {PACKAGES.map((pkg, i) => (
        <div key={pkg.name} className="hb-reveal max-sm:w-[84%] max-sm:shrink-0 max-sm:transform-none max-sm:snap-start max-sm:opacity-100" style={{ ['--hb-delay' as string]: `${i * 80}ms` }}>
          <ServiceCard pkg={pkg} />
        </div>
      ))}
    </div>
  )
}

/* ── Process ──────────────────────────────────────────────────────── */

export function ProcessSteps() {
  const facts = RENTRIGHT_FACTS.filter((f) => ['Company', 'Web app', 'iOS app'].includes(f.label)).map(
    ({ label, value }) => ({ label, value }),
  )
  return <ProcessStepper steps={PROCESS} journey={RENTRIGHT_JOURNEY} facts={facts} />
}

/* ── Open source ──────────────────────────────────────────────────── */

export function ProjectRow({ project }: { project: Project }) {
  return (
    <article className="group grid items-start gap-6 border-b border-hb-line py-9 md:grid-cols-12 md:gap-6">
      <div className="md:col-span-4">
        <h3 className="hb-h1">
          <Link href={project.href} className="transition-colors hover:text-hb-signal">
            {project.name}
          </Link>
        </h3>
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
      <div className="flex flex-wrap gap-x-5 gap-y-3 md:col-span-3 md:justify-end">
        <Button variant="ghost" href={project.href}>
          Case study
        </Button>
        <Button variant="ghost" href={project.live} external>
          Live
        </Button>
        {project.code ? <CodeLink href={project.code} /> : null}
      </div>
    </article>
  )
}

/* ── About ────────────────────────────────────────────────────────── */

export function About({ index = '05' }: { index?: string }) {
  return (
    <div className="hb-container">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-6">
        {/* The portrait has its own white ground, in both themes */}
        <div className="hb-reveal relative aspect-square w-full max-w-[280px] overflow-hidden rounded-hb-xl border border-hb-line bg-white sm:max-w-[380px] lg:col-span-4 lg:max-w-none">
          <Image
            src="/images/profile-cartoon.png"
            alt="Illustrated portrait of Ibrahim Lawal, smiling"
            fill
            sizes="(min-width: 1024px) 400px, (min-width: 640px) 380px, 280px"
            className="object-cover"
          />
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <SectionLabel index={index}>Who you&apos;ll work with</SectionLabel>
          <h2 className="hb-display-2 mt-6">
            I&apos;m Ibrahim Lawal
            <Period />
          </h2>
          <p className="hb-lead mt-6 max-w-[50ch]">
            I design and build websites, mobile apps and the systems behind them, from the first sketch to the App
            Store. I started teaching myself to code in 2020 and have worked as a full-stack developer since 2023. Now I lead
            Highbee, a product studio in Lagos, and RentRight, the company we built for ourselves.
          </p>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
            <Button variant="ghost" href="/resume">
              Read my resume
            </Button>
            <Button variant="ghost" href={CONTACT.linkedin} external>
              LinkedIn
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ── WhatsApp ─────────────────────────────────────────────────────── */

export function WhatsAppButton({ size = 'md', className }: { size?: 'sm' | 'md' | 'lg'; className?: string }) {
  return (
    <Button size={size} variant="secondary" href={CONTACT.whatsapp} external className={className}>
      <span className="inline-flex items-center gap-2">
        <MessageCircle aria-hidden className="size-[1.1em] text-hb-signal" />
        WhatsApp
      </span>
    </Button>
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
            <Button size="lg" href={START_HREF} className="hb-btn-inverse">
              Start a project
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── Start a project ──────────────────────────────────────────────── */

const NEXT_STEPS = [
  'We read your brief and reply by email.',
  'A short call to find the smallest version of the business worth launching.',
  'A written plan with the scope, the timeline and the price.',
]

export function StartProject({ index = '06' }: { index?: string }) {
  return (
    <div className="hb-container">
      {/* Phones: heading, form, then what happens next. From lg the form sits beside both. */}
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-6">
        <div className="lg:col-span-5">
          <SectionLabel index={index}>Start a project</SectionLabel>
          <h2 className="hb-display-2 mt-6">
            Let&apos;s build yours
            <Period />
          </h2>
          <p className="hb-lead mt-6 max-w-[40ch]">
            Tell us what you&apos;re building and where you are with it. We&apos;ll come back with a plan.
          </p>
        </div>
        <div className="lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1">
          <StartProjectForm email={CONTACT.email} />
        </div>
        <div className="lg:col-span-5 lg:col-start-1 lg:row-start-2">
          <p className="hb-label">What happens next</p>
          <ol className="mt-5 border-t border-hb-line">
            {NEXT_STEPS.map((step, i) => (
              <li key={step} className="grid grid-cols-[2.5rem_1fr] gap-2 border-b border-hb-line py-4">
                <span className="hb-data text-hb-ink-3">0{i + 1}</span>
                <span className="text-[15px] leading-[1.5] text-hb-ink">{step}</span>
              </li>
            ))}
          </ol>
          <p className="hb-h3 mt-10">Rather just talk?</p>
          <div className="mt-4">
            <WhatsAppButton />
          </div>
          <p className="hb-small mt-5">
            Or email{' '}
            <a
              href={`mailto:${CONTACT.email}`}
              className="font-medium text-hb-ink underline decoration-hb-line-strong underline-offset-4 transition-colors hover:decoration-hb-signal"
            >
              {CONTACT.email}
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}

/* ── Footer ───────────────────────────────────────────────────────── */

export const CONTACT = {
  email: 'hello@highbee.dev',
  /** Opens a chat with a first line already written; the visitor sends it. */
  whatsapp: `https://wa.me/2348125085287?text=${encodeURIComponent("Hi Ibrahim, I'd like to talk about a project.")}`,
  linkedin: 'https://linkedin.com/in/highbee',
  github: 'https://github.com/highbee808',
}

export function SiteFooter() {
  const cols: { title: string; links: { label: string; href: string; external?: boolean }[] }[] = [
    {
      title: 'Studio',
      // Projects already heads the Work column, as All work
      links: [...NAV_LINKS.filter((l) => l.href !== '/projects'), { label: 'About', href: '/#about' }],
    },
    {
      title: 'Work',
      links: [
        { label: 'All work', href: '/projects' },
        { label: 'RentRight', href: '/projects/rentright' },
        { label: 'TaskRite', href: '/projects/taskrite' },
        { label: 'CoSign', href: '/projects/cosign' },
        { label: 'LaunchKit', href: '/projects/launchkit' },
        { label: 'Upvotely', href: '/projects/upvotely' },
      ],
    },
    {
      title: 'Contact',
      links: [
        { label: 'Start a project', href: START_HREF },
        { label: 'WhatsApp', href: CONTACT.whatsapp, external: true },
        { label: 'Email', href: `mailto:${CONTACT.email}`, external: true },
        { label: 'LinkedIn', href: CONTACT.linkedin, external: true },
        { label: 'GitHub', href: CONTACT.github, external: true },
        { label: 'Resume', href: '/resume' },
      ],
    },
  ]
  return (
    <footer className="pt-20">
      <FooterMarquee />
      <div className="hb-container pb-10 pt-14">
        <div className="grid gap-12 md:grid-cols-12">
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
                  <li key={l.label}>
                    {l.external ? (
                      <a
                        href={l.href}
                        {...(l.href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                        className="text-[14px] text-hb-ink transition-colors hover:text-hb-signal"
                      >
                        {l.label}
                      </a>
                    ) : (
                      <Link href={l.href} className="text-[14px] text-hb-ink transition-colors hover:text-hb-signal">
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 hb-label">
          <span>© {new Date().getFullYear()} Highbee · Lagos, Nigeria</span>
          <span className="inline-flex items-center gap-2">
            <span className="hb-dot !size-1.5" /> Built on the Highbee system
          </span>
        </div>
      </div>
    </footer>
  )
}

/** The closing call to action: one line that keeps moving and turns to the
 *  signal colour on hover. The motion stops for reduced-motion users. */
function FooterMarquee() {
  return (
    <Link
      href={START_HREF}
      aria-label="Let's work together: start a project"
      className="group block border-y border-hb-line py-8 md:py-12"
    >
      <Marquee duration={24}>
        {Array.from({ length: 4 }, (_, i) => (
          <span key={i} className="flex shrink-0 items-center">
            <span className="whitespace-nowrap px-6 font-hb text-[clamp(2.75rem,7.5vw,6.5rem)] font-semibold uppercase leading-[0.95] tracking-[-0.045em] text-hb-ink transition-colors duration-500 ease-hb group-hover:text-hb-signal md:px-10">
              Let&apos;s work together
            </span>
            <ArrowRight
              aria-hidden
              strokeWidth={1.25}
              className="size-[clamp(2.25rem,5vw,4.25rem)] shrink-0 text-hb-signal transition-transform duration-500 ease-hb group-hover:translate-x-2"
            />
          </span>
        ))}
      </Marquee>
    </Link>
  )
}
