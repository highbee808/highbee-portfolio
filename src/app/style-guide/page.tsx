import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { X } from 'lucide-react'
import {
  Button,
  Card,
  Dot,
  Field,
  Ledger,
  Monogram,
  Period,
  SectionHeader,
  SectionLabel,
  Stat,
  Status,
  Wordmark,
} from '@/components/ds/primitives'
import {
  AppScreen,
  RENTRIGHT_APP,
  RENTRIGHT_WEB,
  RentRightAppIcon,
  RentRightMark,
  Screenshot,
  WebScreen,
  type Screen,
} from '@/components/ds/rentright'
import { JourneyRail } from '@/components/ds/journey'
import {
  ChoiceGroup,
  CopyValue,
  RevealObserver,
  ThemeCompare,
  ThemeSwitch,
} from '@/components/ds/interactive'
import {
  CaseStudyFeature,
  CtaBand,
  Hero,
  OPEN_SOURCE,
  PACKAGES,
  ProcessSteps,
  ProjectRow,
  RENTRIGHT_FACTS,
  RENTRIGHT_JOURNEY,
  ServiceCard,
  ServicesGrid,
  SiteFooter,
  SiteNav,
} from '@/components/ds/patterns'

export const metadata: Metadata = {
  title: 'Design system',
  description: 'The Highbee design system: tokens, type, components and patterns.',
  robots: { index: false, follow: false },
}

const NAV = [
  ['principles', 'Principles'],
  ['logo', 'Logo'],
  ['colour', 'Colour'],
  ['type', 'Type'],
  ['layout', 'Layout'],
  ['components', 'Components'],
  ['patterns', 'Patterns'],
  ['screens', 'Screens'],
  ['motion', 'Motion'],
  ['voice', 'Voice'],
] as const

/* ── Data ─────────────────────────────────────────────────────────── */

type Swatch = { name: string; token: string; hex: string; role: string; contrast?: string }

const PAPER: Swatch[] = [
  { name: 'Canvas', token: '--hb-canvas', hex: '#F6F6F3', role: 'Page background' },
  { name: 'Surface', token: '--hb-surface', hex: '#FFFFFF', role: 'Cards, frames' },
  { name: 'Muted', token: '--hb-muted', hex: '#EDEDE9', role: 'Fields, wells' },
  { name: 'Ink', token: '--hb-ink', hex: '#0A0A0A', role: 'Headlines, primary', contrast: '18.3' },
  { name: 'Ink 2', token: '--hb-ink-2', hex: '#5C5C57', role: 'Body, labels', contrast: '6.2' },
  { name: 'Ink 3', token: '--hb-ink-3', hex: '#6B6B65', role: 'Hints, placeholders', contrast: '4.9' },
  { name: 'Signal', token: '--hb-signal', hex: '#E0301E', role: 'The dot. Nothing else.', contrast: '4.2' },
]

const BLACK: Swatch[] = [
  { name: 'Canvas', token: '--hb-canvas', hex: '#000000', role: 'Page background' },
  { name: 'Surface', token: '--hb-surface', hex: '#0B0B0B', role: 'Cards, frames' },
  { name: 'Muted', token: '--hb-muted', hex: '#141414', role: 'Fields, wells' },
  { name: 'Ink', token: '--hb-ink', hex: '#F2F2EF', role: 'Headlines, primary', contrast: '18.7' },
  { name: 'Ink 2', token: '--hb-ink-2', hex: '#A3A39E', role: 'Body, labels', contrast: '8.3' },
  { name: 'Ink 3', token: '--hb-ink-3', hex: '#7C7C77', role: 'Hints, placeholders', contrast: '5.0' },
  { name: 'Signal', token: '--hb-signal', hex: '#FF3B24', role: 'The dot. Nothing else.', contrast: '5.9' },
]

const TYPE_SCALE = [
  { name: 'Display 1', cls: 'hb-display-1', spec: '52 → 132 · 0.90 · −5.5%', sample: 'Idea to launch' },
  { name: 'Display 2', cls: 'hb-display-2', spec: '40 → 80 · 0.95 · −4.5%', sample: 'Selected work' },
  { name: 'Heading 1', cls: 'hb-h1', spec: '32 → 52 · 1.02 · −3.5%', sample: 'Built for Nigerian landlords' },
  { name: 'Heading 2', cls: 'hb-h2', spec: '24 → 34 · 1.10 · −2.5%', sample: 'Web and mobile, one team' },
  { name: 'Heading 3', cls: 'hb-h3', spec: '20 · 1.25 · −1.5%', sample: 'Launch' },
  {
    name: 'Lead',
    cls: 'hb-lead',
    spec: '18 → 22 · 1.50',
    sample: 'You bring the business. We build what it runs on.',
  },
  {
    name: 'Body',
    cls: 'hb-body',
    spec: '16 · 1.60',
    sample: 'Record a payment once. It becomes the receipt you and your tenant both open.',
  },
  { name: 'Small', cls: 'hb-small', spec: '14 · 1.50', sample: 'Free to start. No card required.' },
  { name: 'Label', cls: 'hb-label', spec: 'Mono 12 · caps · +6%', sample: '01 — Flagship' },
  { name: 'Data', cls: 'hb-data text-hb-ink', spec: 'Mono 13 · tabular', sample: 'NGN 1,800,000 · 07 Oct 2026 · RC 9592671' },
]

const SPACE = [4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160]
const RADII = [
  ['xs', 6],
  ['sm', 10],
  ['md', 16],
  ['lg', 24],
  ['xl', 32],
  ['pill', 999],
] as const

/* ── Page ─────────────────────────────────────────────────────────── */

export default function StyleGuidePage() {
  return (
    <div className="hb min-h-screen">
      <RevealObserver />

      {/* Guide bar */}
      <header className="sticky top-0 z-50 border-b border-hb-line bg-[color-mix(in_oklab,var(--hb-canvas)_82%,transparent)] backdrop-blur-xl">
        <div className="hb-container flex h-14 items-center gap-6">
          <a href="#top" className="flex items-center gap-3">
            <Wordmark size="sm" />
            <span className="hidden hb-label sm:inline">Design system 1.0</span>
          </a>
          <nav className="hidden flex-1 justify-center gap-5 lg:flex" aria-label="Style guide sections">
            {NAV.map(([id, label]) => (
              <a key={id} href={`#${id}`} className="text-[13px] text-hb-ink-2 transition-colors hover:text-hb-ink">
                {label}
              </a>
            ))}
          </nav>
          <ThemeSwitch className="ml-auto lg:ml-0" />
        </div>
      </header>

      <main id="top">
        {/* ── Cover ─────────────────────────────────────────────── */}
        <section className="hb-container pb-16 pt-16 md:pb-24 md:pt-24">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <SectionLabel>Highbee design system</SectionLabel>
            <span className="hb-label">v1.0 · 17 Dec 2026</span>
          </div>
          <h1 className="hb-display-1 mt-10 max-w-[12ch]">
            One studio, two lights, one signal
            <Period />
          </h1>
          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <p className="hb-lead lg:col-span-7">
              The rules every Highbee page is built from: a Paper theme and a true-black theme, one typeface, and a
              single red dot that means something every time it appears.
            </p>
            <div className="flex items-end lg:col-span-5 lg:justify-end">
              <p className="hb-small max-w-[34ch]">
                Drag the red handle below to compare the homepage hero in both themes. Use the switch at the top to
                change the whole page.
              </p>
            </div>
          </div>
        </section>

        <section className="hb-container">
          <ThemeCompare>
            <div className="pointer-events-none">
              <div className="hb-container border-b border-hb-line">
                <SiteNav />
              </div>
              <Hero compact />
              <div className="h-10" />
            </div>
          </ThemeCompare>
        </section>

        {/* ── Principles ────────────────────────────────────────── */}
        <section id="principles" className="scroll-mt-20 pt-[var(--hb-section)]">
          <div className="hb-container">
            <SectionHeader
              index="01"
              label="Principles"
              title={
                <>
                  Four rules, no exceptions
                  <Period />
                </>
              }
              lead="When a design decision is unclear, these decide it."
            />
            <div className="mt-16 grid gap-px overflow-hidden rounded-hb-lg border border-hb-line bg-hb-line md:grid-cols-2">
              {[
                {
                  t: 'One signal',
                  d: 'Red is never decoration. It marks the one thing that matters: the end of a statement, something live, or the next step.',
                },
                {
                  t: 'Show the real thing',
                  d: 'Products, not stock art. Every case study shows real screens, the real company and real numbers, or no numbers at all.',
                },
                {
                  t: 'Two lights, one system',
                  d: 'Every component is designed for Paper and Black at the same time. Nothing is built for one theme and patched for the other.',
                },
                {
                  t: 'Say it plainly',
                  d: 'Short sentences, ordinary words, no hype. If it would sound odd said out loud to a founder, rewrite it.',
                },
              ].map((p, i) => (
                <div
                  key={p.t}
                  className="hb-reveal bg-hb-canvas p-8 md:p-12"
                  style={{ ['--hb-delay' as string]: `${i * 70}ms` }}
                >
                  <span className="hb-data text-hb-ink-3">0{i + 1}</span>
                  <h3 className="hb-h1 mt-10">
                    {p.t}
                    <Period />
                  </h3>
                  <p className="hb-body mt-4 max-w-[44ch]">{p.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Logo ──────────────────────────────────────────────── */}
        <section id="logo" className="scroll-mt-20 pt-[var(--hb-section)]">
          <div className="hb-container">
            <SectionHeader
              index="02"
              label="Logo"
              title={
                <>
                  The name ends on the dot
                  <Period />
                </>
              }
              lead="The wordmark is the brand's first full stop. The same dot closes every headline on the site, so the logo and the writing feel like one voice."
            />

            <div className="mt-16 grid gap-4 md:grid-cols-2">
              {(['light', 'dark'] as const).map((t) => (
                <div
                  key={t}
                  data-theme={t}
                  className="hb hb-reveal relative grid aspect-[16/10] place-items-center rounded-hb-xl border border-hb-line"
                >
                  <Wordmark size="xl" />
                  <span className="absolute bottom-5 left-6 hb-label">{t === 'light' ? 'On Paper' : 'On Black'}</span>
                </div>
              ))}
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-3">
              <Card className="flex flex-col justify-between gap-10 p-8 md:col-span-1">
                <div className="flex items-end gap-4">
                  <Monogram size={88} />
                  <Monogram size={56} />
                  <Monogram size={36} />
                  <Monogram size={24} />
                </div>
                <div>
                  <p className="hb-h3">Monogram</p>
                  <p className="hb-small mt-2">
                    For the favicon, social avatars and app tiles. An app-icon shape, because that&apos;s what we
                    ship.
                  </p>
                </div>
              </Card>
              <Card className="p-8 md:col-span-2">
                <p className="hb-h3">Rules</p>
                <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                  {[
                    ['Clear space', 'Four dot-widths on every side. Nothing enters that space.'],
                    ['Minimum size', '72px wide on screen. Below that, use the monogram.'],
                    ['The dot', 'Always signal red. Never recoloured, outlined or animated in the logo.'],
                    ['Backgrounds', 'Paper or Black only. Never on photos or colour without a plate.'],
                  ].map(([k, v]) => (
                    <li key={k} className="border-t border-hb-line pt-4">
                      <p className="hb-label">{k}</p>
                      <p className="hb-small mt-2 !text-hb-ink">{v}</p>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {[
                {
                  label: 'No gradients',
                  node: (
                    <span className="bg-linear-to-r from-fuchsia-500 to-orange-400 bg-clip-text text-[40px] font-semibold tracking-[-0.045em] text-transparent">
                      Highbee
                    </span>
                  ),
                },
                {
                  label: 'No colour plates',
                  node: (
                    <span className="rounded-hb-sm bg-hb-signal px-5 py-3">
                      <Wordmark size="lg" className="!text-white" />
                    </span>
                  ),
                },
                {
                  label: 'No stretching',
                  node: (
                    <span className="inline-block origin-center scale-x-[1.45]">
                      <Wordmark size="lg" />
                    </span>
                  ),
                },
              ].map((d) => (
                <div key={d.label} className="rounded-hb-lg border border-dashed border-hb-line-strong p-6">
                  <div className="grid h-28 place-items-center opacity-70">{d.node}</div>
                  <p className="mt-4 flex items-center gap-2 hb-label">
                    <X className="size-3.5 text-hb-signal" /> {d.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Colour ────────────────────────────────────────────── */}
        <section id="colour" className="scroll-mt-20 pt-[var(--hb-section)]">
          <div className="hb-container">
            <SectionHeader
              index="03"
              label="Colour"
              title={
                <>
                  Ink, paper and one red
                  <Period />
                </>
              }
              lead="Two palettes with identical roles. Components only ever use the role, never the hex, so every screen works in both. Click a value to copy it."
            />

            <div className="mt-16 grid gap-4 lg:grid-cols-2">
              {(
                [
                  ['light', 'Paper', PAPER],
                  ['dark', 'Black', BLACK],
                ] as const
              ).map(([t, name, swatches]) => (
                <div key={t} data-theme={t} className="hb overflow-hidden rounded-hb-xl border border-hb-line">
                  <div className="flex items-center justify-between px-6 pb-4 pt-6 md:px-8">
                    <p className="hb-h2">
                      {name}
                      <Period />
                    </p>
                    <span className="hb-label">Contrast vs canvas</span>
                  </div>
                  <ul>
                    {swatches.map((s) => (
                      <li
                        key={s.name}
                        className="grid grid-cols-[auto_1fr_auto] items-center gap-4 border-t border-hb-line px-6 py-3.5 md:px-8"
                      >
                        <span
                          className="size-10 rounded-hb-sm border border-hb-line"
                          style={{ background: s.hex }}
                        />
                        <span className="min-w-0">
                          <span className="block text-[14px] font-medium text-hb-ink">{s.name}</span>
                          <span className="block truncate text-[12.5px] text-hb-ink-2">{s.role}</span>
                        </span>
                        <span className="flex items-center gap-4">
                          <CopyValue value={s.hex} />
                          <span className="hb-data w-12 text-right text-hb-ink-2">
                            {s.contrast ? `${s.contrast}:1` : '—'}
                          </span>
                        </span>
                      </li>
                    ))}
                    <li className="grid grid-cols-[auto_1fr_auto] items-center gap-4 border-t border-hb-line px-6 py-3.5 md:px-8">
                      <span className="grid size-10 place-items-center rounded-hb-sm border border-hb-line">
                        <span className="h-px w-6 bg-hb-line-strong" />
                      </span>
                      <span>
                        <span className="block text-[14px] font-medium text-hb-ink">Line</span>
                        <span className="block text-[12.5px] text-hb-ink-2">Hairlines at 9–10% and 18–20% ink</span>
                      </span>
                      <span className="hb-data text-hb-ink-2">--hb-line</span>
                    </li>
                  </ul>
                </div>
              ))}
            </div>

            {/* Signal rules */}
            <div className="mt-20 grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="hb-h2">
                  Where the signal goes
                  <Period />
                </p>
                <p className="hb-body mt-4">
                  Four places, and only four. If red appears anywhere else, it&apos;s a bug. Signal is 4.2:1 on Paper,
                  so it&apos;s used for marks and large text, never for body copy.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
                {[
                  {
                    k: 'The period',
                    d: 'Closes statements: headlines, the wordmark.',
                    node: (
                      <span className="hb-h1">
                        Shipped
                        <Period />
                      </span>
                    ),
                  },
                  {
                    k: 'Live',
                    d: 'Something is running right now.',
                    node: <Status tone="live">Live on App Store</Status>,
                  },
                  {
                    k: 'Next step',
                    d: 'The primary action fills with red on hover.',
                    node: <Button>Start a project</Button>,
                  },
                  {
                    k: 'Focus and errors',
                    d: 'Keyboard focus rings and form errors.',
                    node: (
                      <span className="flex h-11 w-full max-w-[240px] items-center rounded-hb-sm border border-hb-ink bg-hb-surface px-4 text-[14px] text-hb-ink shadow-[0_0_0_4px_var(--hb-signal-soft)]">
                        founder@company.com
                      </span>
                    ),
                  },
                ].map((r) => (
                  <Card key={r.k} className="flex flex-col p-6">
                    <div className="grid h-24 place-items-center">{r.node}</div>
                    <p className="mt-4 border-t border-hb-line pt-4 text-[14px] font-medium text-hb-ink">{r.k}</p>
                    <p className="hb-small mt-1">{r.d}</p>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Type ──────────────────────────────────────────────── */}
        <section id="type" className="scroll-mt-20 pt-[var(--hb-section)]">
          <div className="hb-container">
            <SectionHeader
              index="04"
              label="Type"
              title={
                <>
                  One family, set tight
                  <Period />
                </>
              }
              lead="Geist for everything people read, Geist Mono for everything that's a record: dates, references, amounts and labels. Weights stay at 400, 500 and 600."
            />

            <div className="mt-16 grid gap-4 md:grid-cols-2">
              <Card className="overflow-hidden p-8">
                <p className="hb-label">Geist · Sans</p>
                <p className="mt-6 text-[clamp(120px,16vw,220px)] font-semibold leading-[0.8] tracking-[-0.06em]">Aa</p>
                <div className="mt-8 flex gap-6 border-t border-hb-line pt-5 text-[15px] text-hb-ink">
                  <span className="font-normal">Regular 400</span>
                  <span className="font-medium">Medium 500</span>
                  <span className="font-semibold">Semibold 600</span>
                </div>
              </Card>
              <Card className="flex flex-col overflow-hidden p-8">
                <p className="hb-label">Geist Mono · Records</p>
                <div className="mt-6 flex-1 space-y-3 font-hb-mono text-[clamp(18px,2.2vw,26px)] tracking-[-0.02em] text-hb-ink">
                  <p>RC 9592671</p>
                  <p>NGN 1,800,000.00</p>
                  <p>v0.1.5 · iOS 16.4+</p>
                  <p className="text-hb-ink-3">07 Oct 2026 → Sep 2027</p>
                </div>
                <p className="hb-small mt-8 border-t border-hb-line pt-5">
                  Tabular figures, so numbers line up in ledgers and tables.
                </p>
              </Card>
            </div>

            <div className="mt-12 border-t border-hb-line">
              {TYPE_SCALE.map((t) => (
                <div
                  key={t.name}
                  className="grid items-baseline gap-3 border-b border-hb-line py-7 md:grid-cols-12 md:gap-6"
                >
                  <div className="md:col-span-3">
                    <p className="text-[14px] font-medium text-hb-ink">{t.name}</p>
                    <p className="hb-data mt-1 text-hb-ink-2">.{t.cls.split(' ')[0]}</p>
                    <p className="hb-data text-hb-ink-3">{t.spec}</p>
                  </div>
                  <div className="min-w-0 md:col-span-9">
                    <p className={t.cls}>
                      {t.sample}
                      {t.cls.startsWith('hb-display') || t.cls.startsWith('hb-h') ? <Period /> : null}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {[
                ['Sentence case', 'Headlines are sentences. Capitalise the first word and names only.'],
                ['Statements end on red', 'A headline that states something ends with the signal period. Questions end in ink.'],
                ['Measure', 'Body text stops at about 65 characters; leads at 50. Long lines feel like terms and conditions.'],
              ].map(([k, v]) => (
                <div key={k} className="border-t border-hb-ink pt-4">
                  <p className="text-[14px] font-medium text-hb-ink">{k}</p>
                  <p className="hb-small mt-2">{v}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Layout ────────────────────────────────────────────── */}
        <section id="layout" className="scroll-mt-20 pt-[var(--hb-section)]">
          <div className="hb-container">
            <SectionHeader
              index="05"
              label="Layout"
              title={
                <>
                  Room to breathe
                  <Period />
                </>
              }
              lead="A 4px base, a 12-column grid capped at 1240px, and generous section spacing. Calm comes from space, not from effects."
            />

            <div className="mt-16 grid gap-4 lg:grid-cols-2">
              <Card className="p-8">
                <p className="hb-label">Spacing · 4px base</p>
                <ul className="mt-6 space-y-2.5">
                  {SPACE.map((s) => (
                    <li key={s} className="grid grid-cols-[48px_1fr] items-center gap-4">
                      <span className="hb-data text-hb-ink-2">{s}</span>
                      <span className="h-3 rounded-[3px] bg-hb-ink" style={{ width: `${(s / 160) * 100}%` }} />
                    </li>
                  ))}
                </ul>
              </Card>
              <div className="grid gap-4">
                <Card className="p-8">
                  <p className="hb-label">Radius</p>
                  <div className="mt-6 flex flex-wrap items-end gap-4">
                    {RADII.map(([name, r]) => (
                      <div key={name} className="flex flex-col items-center gap-2">
                        <span
                          className="size-16 border border-hb-line-strong bg-hb-muted"
                          style={{ borderRadius: r }}
                        />
                        <span className="hb-data text-hb-ink-2">
                          {name} {name === 'pill' ? '' : r}
                        </span>
                      </div>
                    ))}
                  </div>
                </Card>
                <Card className="p-8">
                  <p className="hb-label">Layout tokens</p>
                  <Ledger
                    className="mt-5"
                    rows={[
                      { label: 'Max width', value: '1240px' },
                      { label: 'Gutter', value: '20 → 40px' },
                      { label: 'Section', value: '88 → 168px' },
                      { label: 'Grid', value: '12 columns · 24px gap' },
                    ]}
                  />
                </Card>
              </div>
            </div>

            <div className="mt-4 overflow-hidden rounded-hb-xl border border-hb-line p-6 md:p-8">
              <p className="hb-label">12-column grid</p>
              <div className="mt-6 grid grid-cols-6 gap-3 md:grid-cols-12 md:gap-6">
                {Array.from({ length: 12 }).map((_, i) => (
                  <div
                    key={i}
                    className={`h-28 rounded-hb-xs bg-hb-signal-soft ${i > 5 ? 'hidden md:block' : ''}`}
                  >
                    <span className="block p-2 hb-data text-hb-ink-2">{i + 1}</span>
                  </div>
                ))}
              </div>
              <p className="hb-small mt-5">
                Common splits: 5 + 7 for feature sections, 3 + 9 for section headers, 4 × 3 for cards.
              </p>
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {(['light', 'dark'] as const).map((t) => (
                <div key={t} data-theme={t} className="hb rounded-hb-xl p-8 md:p-10">
                  <p className="hb-label">Elevation on {t === 'light' ? 'Paper' : 'Black'}</p>
                  <Card className="mt-6 p-6">
                    <p className="text-[15px] font-medium text-hb-ink">
                      {t === 'light' ? 'Hairline and a soft shadow' : 'Hairline only'}
                    </p>
                    <p className="hb-small mt-1">
                      {t === 'light'
                        ? 'Shadows stay under 15% opacity and fall downward.'
                        : 'No shadows on black. Depth comes from surface steps and lines.'}
                    </p>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Components ────────────────────────────────────────── */}
        <section id="components" className="scroll-mt-20 pt-[var(--hb-section)]">
          <div className="hb-container">
            <SectionHeader
              index="06"
              label="Components"
              title={
                <>
                  The parts
                  <Period />
                </>
              }
              lead="Everything here lives in src/components/ds and is the only way pages get built."
            />

            {/* Buttons */}
            <ComponentBlock title="Buttons" note="Hover the primary button: the dot grows into the fill.">
              <div className="flex flex-wrap items-center gap-3">
                <Button size="lg">Start a project</Button>
                <Button>Start a project</Button>
                <Button size="sm">Start a project</Button>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Button variant="secondary" size="lg">
                  See RentRight
                </Button>
                <Button variant="secondary" href="https://rentright.live" external>
                  rentright.live
                </Button>
                <span className="mx-2 h-6 w-px bg-hb-line" />
                <Button variant="ghost">Read the case study</Button>
                <Button variant="ghost" href="https://github.com/highbee808" external>
                  GitHub
                </Button>
              </div>
            </ComponentBlock>

            {/* Status */}
            <ComponentBlock title="Status" note="Live pulses in signal. In progress is hollow. Everything else is plain.">
              <div className="flex flex-wrap gap-2">
                <Status tone="live">Live on App Store</Status>
                <Status tone="live">Live on web</Status>
                <Status tone="progress">Android · in progress</Status>
                <Status>Open source</Status>
                <Status>Case study</Status>
              </div>
            </ComponentBlock>

            {/* Section header */}
            <ComponentBlock title="Section header" note="Index, label and a headline that ends on the signal.">
              <SectionHeader
                index="02"
                label="Services"
                title={
                  <>
                    Four ways to work together
                    <Period />
                  </>
                }
                lead="From a website that tests the idea to a partner who keeps shipping after launch."
              />
            </ComponentBlock>

            {/* Cards */}
            <ComponentBlock title="Cards" note="Service card, stats and the ledger for facts.">
              <div className="grid gap-4 lg:grid-cols-3">
                <ServiceCard pkg={PACKAGES[2]} />
                <Card className="flex flex-col justify-between gap-10 p-8">
                  <p className="hb-label">Stats</p>
                  <div className="grid grid-cols-2 gap-8">
                    <Stat value="5.0" label="App Store rating" />
                    <Stat value="2" label="Platforms live" />
                  </div>
                  <p className="hb-small">Only real, current numbers. If we can&apos;t source it, it doesn&apos;t ship.</p>
                </Card>
                <Card className="p-8">
                  <p className="hb-label">Ledger</p>
                  <Ledger className="mt-5" rows={RENTRIGHT_FACTS.slice(0, 4)} />
                </Card>
              </div>
            </ComponentBlock>

            {/* Form */}
            <ComponentBlock title="Form" note="Fields sit in Muted and lift to Surface on focus. Errors use the dot, not a red wall.">
              <div className="grid gap-8 lg:grid-cols-2">
                <div className="grid gap-6">
                  <Field id="sg-name" label="Your name" placeholder="Ada Okafor" />
                  <Field
                    id="sg-email"
                    label="Email"
                    placeholder="ada@company.com"
                    error="That email looks incomplete."
                  />
                </div>
                <div className="grid gap-6">
                  <ChoiceGroup
                    label="What are you building?"
                    options={['Website', 'Web app', 'iOS app', 'Android app', 'Not sure yet']}
                  />
                  <Field
                    id="sg-brief"
                    label="Tell us about the business"
                    multiline
                    hint="Two or three sentences is plenty."
                    placeholder="We help landlords in Lagos…"
                  />
                </div>
              </div>
            </ComponentBlock>

            {/* Nav */}
            <ComponentBlock title="Navigation" note="Wordmark, five links, the theme switch and one primary action.">
              <div className="rounded-hb-md border border-hb-line px-5">
                <SiteNav />
              </div>
            </ComponentBlock>

            {/* Frames */}
            <ComponentBlock
              title="Device frames"
              note="Real screenshots in a monochrome frame. Switch the theme: the web shot is a light and dark pair and follows it. The phone frame adds a Dynamic Island only when the screenshot has none."
            >
              <div className="grid items-center gap-10 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <WebScreen screen={RENTRIGHT_WEB.tenantHome} sizes="(min-width: 1024px) 560px, 100vw" />
                </div>
                <div className="flex justify-center gap-5 lg:col-span-5">
                  <AppScreen screen={RENTRIGHT_APP.shortlets} width={220} />
                  <AppScreen screen={RENTRIGHT_APP.signIn} width={220} className="hidden sm:block" />
                </div>
              </div>
            </ComponentBlock>

            {/* Journey */}
            <ComponentBlock title="Journey rail" note="A business told as milestones. Done in ink, live in signal, next hollow.">
              <JourneyRail milestones={RENTRIGHT_JOURNEY} />
            </ComponentBlock>
          </div>
        </section>

        {/* ── Patterns ──────────────────────────────────────────── */}
        <section id="patterns" className="scroll-mt-20 pt-[var(--hb-section)]">
          <div className="hb-container">
            <SectionHeader
              index="07"
              label="Patterns"
              title={
                <>
                  Sections of the new site
                  <Period />
                </>
              }
              lead="Full sections assembled from the parts, with real copy. These are the building blocks for the homepage."
            />
          </div>

          <PatternLabel>Hero</PatternLabel>
          <Hero />

          <PatternLabel>Flagship case study</PatternLabel>
          <CaseStudyFeature />

          <PatternLabel>Services</PatternLabel>
          <div className="hb-container">
            <ServicesGrid />
          </div>

          <PatternLabel>Process</PatternLabel>
          <div className="hb-container">
            <ProcessSteps />
          </div>

          <PatternLabel>Open source</PatternLabel>
          <div className="hb-container">
            <div className="border-t border-hb-line">
              {OPEN_SOURCE.map((p) => (
                <ProjectRow key={p.name} project={p} />
              ))}
            </div>
          </div>

          <PatternLabel>Call to action</PatternLabel>
          <CtaBand />

          <PatternLabel>Footer</PatternLabel>
          <SiteFooter />
        </section>

        {/* ── Screens ───────────────────────────────────────────── */}
        <section id="screens" className="scroll-mt-20 pt-[var(--hb-section)]">
          <div className="hb-container">
            <SectionHeader
              index="08"
              label="Screens"
              title={
                <>
                  Show the real thing
                  <Period />
                </>
              }
              lead="Every product image is a screenshot of the live product: rentright.live and the iOS app. Nothing is redrawn, and the client's logo is their own file."
            />

            <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {SCREEN_RULES.map(([title, detail]) => (
                <Card key={title} className="p-6">
                  <p className="text-[15px] font-medium text-hb-ink">{title}</p>
                  <p className="hb-small mt-2">{detail}</p>
                </Card>
              ))}
            </div>

            <ComponentBlock
              title="RentRight brand"
              note="Taken from the RentRight repo, never redrawn: the mark from public/brand and the icon the App Store shows."
            >
              <div className="flex flex-wrap items-end gap-10">
                <figure className="flex flex-col items-start gap-4">
                  <div className="flex items-end gap-5">
                    <RentRightAppIcon size={96} />
                    <RentRightAppIcon size={64} />
                    <RentRightAppIcon size={40} />
                  </div>
                  <figcaption className="hb-label">App icon</figcaption>
                </figure>
                <figure className="flex flex-col items-start gap-4">
                  <div className="flex items-end gap-6 text-hb-ink">
                    <RentRightMark className="h-24" />
                    <RentRightMark className="h-16 text-[#008751]" />
                    <RentRightMark className="h-10" />
                  </div>
                  <figcaption className="hb-label">Mark, in ink or RentRight green</figcaption>
                </figure>
              </div>
            </ComponentBlock>

            <ComponentBlock
              title="Web app"
              note="Captured at 1440 × 900 from the demo accounts, saved 2400 wide. The landlord set shows some launch-test entries; prefer the tenant set on public pages."
            >
              <div className="grid gap-x-4 gap-y-8 sm:grid-cols-2 xl:grid-cols-3">
                {WEB_LIBRARY.map(([label, screen, flag]) => (
                  <ScreenTile key={screen.src} label={label} screen={screen} flag={flag}>
                    <div className="aspect-[2400/1416] overflow-hidden rounded-hb-sm border border-hb-line bg-hb-surface">
                      <Screenshot
                        screen={screen}
                        sizes="(min-width: 1280px) 300px, (min-width: 640px) 45vw, 100vw"
                        cover
                      />
                    </div>
                  </ScreenTile>
                ))}
              </div>
            </ComponentBlock>

            <ComponentBlock
              title="iPhone app"
              note="Light shots from the App Store build, dark shots from a phone, both at full device resolution. Only screens with clean demo data are kept."
            >
              <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 xl:grid-cols-6">
                {APP_LIBRARY.map(([label, screen]) => (
                  <ScreenTile key={screen.src} label={label} screen={screen}>
                    <AppScreen screen={screen} width={160} />
                  </ScreenTile>
                ))}
              </div>
            </ComponentBlock>
          </div>
        </section>

        {/* ── Motion ────────────────────────────────────────────── */}
        <section id="motion" className="scroll-mt-20 pt-[var(--hb-section)]">
          <div className="hb-container">
            <SectionHeader
              index="09"
              label="Motion"
              title={
                <>
                  Arrive fast, settle slowly
                  <Period />
                </>
              }
              lead="Motion explains what changed. It never performs. Three moments carry the brand: the dot filling a button, the theme spreading from your click, and content rising into place as you scroll."
            />

            <div className="mt-16 grid gap-4 lg:grid-cols-3">
              <Card className="p-8">
                <p className="hb-label">Easing</p>
                <svg viewBox="-4 -4 108 108" className="mt-6 h-40 w-full" aria-hidden>
                  <rect x="0" y="0" width="100" height="100" fill="none" stroke="var(--hb-line)" />
                  <path d="M0 100 C 22 0, 36 0, 100 0" fill="none" stroke="var(--hb-ink)" strokeWidth="2" />
                  <path
                    d="M0 100 C 65 100, 35 0, 100 0"
                    fill="none"
                    stroke="var(--hb-ink-3)"
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                  />
                  <circle cx="100" cy="0" r="3.5" fill="var(--hb-signal)" />
                </svg>
                <div className="mt-6 space-y-2">
                  <p className="hb-data text-hb-ink">ease · (0.22, 1, 0.36, 1)</p>
                  <p className="hb-data text-hb-ink-2">in-out · (0.65, 0, 0.35, 1) · theme reveal</p>
                </div>
              </Card>
              <Card className="p-8 lg:col-span-2">
                <p className="hb-label">Durations</p>
                <Ledger
                  className="mt-5"
                  rows={[
                    { label: 'Fast · 160ms', value: 'Colour and border on hover' },
                    { label: 'Base · 260ms', value: 'UI state: switches, chips, menus' },
                    { label: 'Slow · 520ms', value: 'The dot filling the primary button' },
                    { label: 'Reveal · 760ms', value: 'Entrances: 16px rise, 90ms stagger' },
                    { label: 'Theme · 680ms', value: 'Circle reveal from the click point' },
                  ]}
                />
                <p className="hb-small mt-6">
                  When a device asks for reduced motion, all of it stops: the theme switches instantly, nothing
                  pulses and nothing slides.
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* ── Voice ─────────────────────────────────────────────── */}
        <section id="voice" className="scroll-mt-20 pt-[var(--hb-section)]">
          <div className="hb-container">
            <SectionHeader
              index="10"
              label="Voice"
              title={
                <>
                  Talk like a builder
                  <Period />
                </>
              }
              lead="Confident, plain and specific. We say what we built, for whom, and what happened next."
            />

            <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {[
                ['We and I', '"We" is the studio. "I" is Ibrahim, used in personal notes, the About page and case study asides.'],
                ['Real over impressive', 'Name the product, the company and the platform. Specifics beat adjectives every time.'],
                ['Numbers are earned', 'Only publish a number we can point to. No rounding up, no "500+".'],
                ['No hype', 'No exclamation marks, no "cutting-edge", no "magic". Calm reads as confident.'],
              ].map(([k, v]) => (
                <div key={k} className="border-t border-hb-ink pt-4">
                  <p className="text-[15px] font-medium text-hb-ink">{k}</p>
                  <p className="hb-small mt-2">{v}</p>
                </div>
              ))}
            </div>

            <div className="mt-12 overflow-hidden rounded-hb-xl border border-hb-line">
              {[
                [
                  'We build the website, the mobile app and the system behind them.',
                  'We leverage cutting-edge, AI-powered full-stack solutions.',
                ],
                ['RentRight is live on the web and on the App Store.', '500+ happy users love RentRight!'],
                ['Start a project', "Let's make magic happen ✨"],
              ].map(([good, bad], i) => (
                <div key={i} className="grid border-b border-hb-line last:border-b-0 md:grid-cols-2">
                  <div className="flex gap-4 p-6 md:p-8">
                    <Dot className="mt-2 !size-2" />
                    <div>
                      <p className="hb-label">Say</p>
                      <p className="mt-2 text-[18px] tracking-[-0.015em] text-hb-ink">{good}</p>
                    </div>
                  </div>
                  <div className="flex gap-4 border-t border-hb-line bg-hb-muted p-6 md:border-l md:border-t-0 md:p-8">
                    <X className="mt-1 size-4 shrink-0 text-hb-ink-3" />
                    <div>
                      <p className="hb-label">Not</p>
                      <p className="mt-2 text-[18px] tracking-[-0.015em] text-hb-ink-3 line-through decoration-hb-line-strong">
                        {bad}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 grid gap-8 md:grid-cols-2">
              <div>
                <p className="hb-label">Words we use</p>
                <p className="mt-4 text-[20px] leading-[1.6] tracking-[-0.015em] text-hb-ink">
                  build · launch · business · founder · product · website · app · live · record · ship
                </p>
              </div>
              <div>
                <p className="hb-label">Words we avoid</p>
                <p className="mt-4 text-[20px] leading-[1.6] tracking-[-0.015em] text-hb-ink-3">
                  leverage · cutting-edge · solutions · synergy · revolutionary · seamless · magic · AI-powered (as a
                  headline)
                </p>
              </div>
            </div>
          </div>
        </section>

        <footer className="hb-container mt-[var(--hb-section)] flex flex-wrap items-center justify-between gap-4 border-t border-hb-line py-10 hb-label">
          <span className="flex items-center gap-2">
            <Dot className="!size-1.5" /> Highbee design system 1.0
          </span>
          <span>src/styles/hb-tokens.css · src/components/ds</span>
        </footer>
      </main>
    </div>
  )
}

/* ── Local helpers ────────────────────────────────────────────────── */

const SCREEN_RULES = [
  ['Real screens only', 'Capture the live product with demo data. Never redraw a screen or swap in a stand-in logo.'],
  ['Sharp at any size', 'Web at 1440 × 900, saved 2400 wide. iPhone at full device resolution.'],
  ['Pair light and dark', 'When the product has a dark mode, capture both. The pair follows the site theme.'],
  ['Product colours stay', "RentRight's green lives inside the frame. The frame around it stays monochrome."],
] as const

const WEB_LIBRARY: [string, Screen, string?][] = [
  ['Tenant home', RENTRIGHT_WEB.tenantHome],
  ['Payments & receipts', RENTRIGHT_WEB.tenantPayments],
  ['Tenant maintenance', RENTRIGHT_WEB.tenantMaintenance],
  ['Receipt', RENTRIGHT_WEB.receipt],
  ['Rent records', RENTRIGHT_WEB.records],
  ['Landlord overview', RENTRIGHT_WEB.overview, 'Test entries'],
  ['Properties', RENTRIGHT_WEB.properties, 'Test entries'],
  ['Landlord maintenance', RENTRIGHT_WEB.maintenance, 'Test entries'],
]

const APP_LIBRARY: [string, Screen][] = [
  ['Landlord home', RENTRIGHT_APP.home],
  ['Unit record', RENTRIGHT_APP.unit],
  ['Units', RENTRIGHT_APP.units],
  ['Maintenance', RENTRIGHT_APP.maintenance],
  ['Shortlets', RENTRIGHT_APP.shortlets],
  ['Sign in', RENTRIGHT_APP.signIn],
]

/** A library tile. A light/dark pair shows the shot for the current theme. */
function ScreenTile({
  label,
  screen,
  flag,
  children,
}: {
  label: string
  screen: Screen
  flag?: string
  children: ReactNode
}) {
  const name = (src: string) => src.split('/').pop()
  return (
    <figure className="min-w-0">
      {children}
      <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <span className="text-[14px] font-medium text-hb-ink">{label}</span>
        {flag && <span className="hb-label !text-hb-signal">{flag}</span>}
        {screen.dark && <span className="hb-label">Light + dark</span>}
        <span className="w-full min-w-0 font-hb-mono text-[11px] text-hb-ink-3">
          {screen.dark && <span className="hb-when-dark truncate">{name(screen.dark)}</span>}
          <span className={screen.dark ? 'hb-when-light truncate' : 'block truncate'}>{name(screen.src)}</span>
        </span>
      </figcaption>
    </figure>
  )
}

function ComponentBlock({
  title,
  note,
  children,
}: {
  title: string
  note: string
  children: ReactNode
}) {
  return (
    <div className="mt-16 grid gap-8 border-t border-hb-line pt-10 lg:grid-cols-12 lg:gap-6">
      <div className="lg:col-span-3">
        <p className="text-[15px] font-medium text-hb-ink">{title}</p>
        <p className="hb-small mt-2 max-w-[30ch]">{note}</p>
      </div>
      <div className="min-w-0 lg:col-span-9">{children}</div>
    </div>
  )
}

function PatternLabel({ children }: { children: ReactNode }) {
  return (
    <div className="hb-container mb-10 mt-24 md:mt-32">
      <div className="flex items-center gap-4">
        <span className="hb-label !text-hb-ink">{children}</span>
        <span className="h-px flex-1 bg-hb-line" />
      </div>
    </div>
  )
}
