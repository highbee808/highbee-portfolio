import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { RevealObserver } from '@/components/ds/interactive'
import { SiteHeader } from '@/components/ds/site-header'
import { CONTACT, SiteFooter } from '@/components/ds/patterns'
import { BackLink } from '@/components/ds/page-kit'
import { PrintButton } from '@/components/ds/print-button'
import { Period } from '@/components/ds/primitives'

const TITLE = 'Resume'
const DESCRIPTION =
  'Resume for Ibrahim Lawal, founder of Highbee and RentRight: a full-stack developer building websites, web apps and mobile apps with Next.js, Expo and Supabase.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/resume' },
  openGraph: { title: 'Ibrahim Lawal, resume', description: DESCRIPTION, url: '/resume', type: 'profile' },
  twitter: { title: 'Ibrahim Lawal, resume', description: DESCRIPTION },
}

const EXPERIENCE = [
  {
    role: 'Founder',
    org: 'RentRight Africa Technology Ltd',
    period: '2026 – Present',
    summary: 'Took the studio’s own product from a name on paper to a registered company with a live web app and iOS app.',
    points: [
      'Registered the company in June 2026, RC 9592671',
      'Designed and built rentright.live and the iOS app on one Supabase backend',
      'Launched on the App Store, rated 5.0, with Android in progress',
    ],
  },
  {
    role: 'Full-stack developer',
    org: 'Highbee, freelance',
    period: '2023 – Present',
    summary: 'Websites, web apps and mobile apps for founders and businesses.',
    points: [
      'Built TaskRite, an AI task management platform with 9 specialised AI agents',
      'Released LaunchKit and Upvotely as free, open-source tools',
      'Integrated Claude AI into client projects for automation',
    ],
  },
]

const PROJECTS = [
  {
    name: 'RentRight',
    detail: 'Shared rent records for Nigerian landlords and tenants, on the web and on iPhone.',
    meta: 'Live on web · App Store, 5.0 · Android in progress',
    tech: ['Next.js', 'Expo', 'Supabase', 'Paystack'],
    href: 'https://rentright.live',
  },
  {
    name: 'TaskRite',
    detail: 'AI task management platform with 9 specialised AI agents.',
    meta: '27 database migrations · 50+ components · 100% TypeScript',
    tech: ['Next.js', 'TypeScript', 'Claude AI', 'Supabase'],
    href: 'https://trytaskrite.com',
  },
  {
    name: 'LaunchKit',
    detail: 'Free legal document generator with 31 document types. Open source.',
    meta: 'Markdown and HTML export · no account',
    tech: ['Next.js', 'TypeScript', 'Framer Motion'],
    href: 'https://launchkit.highbee.dev',
  },
  {
    name: 'Upvotely',
    detail: 'Feature voting board for product teams. Open source.',
    meta: 'Open-source or private download from one config switch',
    tech: ['Next.js', 'Supabase'],
    href: 'https://upvotely.highbee.dev',
  },
]

const SKILLS = [
  { group: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'] },
  { group: 'Mobile', items: ['Expo', 'React Native', 'App Store release'] },
  { group: 'Backend', items: ['Node.js', 'Supabase', 'PostgreSQL', 'REST APIs', 'tRPC', 'Paystack'] },
  { group: 'AI and tools', items: ['Claude', 'OpenAI', 'Git', 'Vercel', 'Figma'] },
]

const LINKS = [
  { label: 'Email', value: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { label: 'Web', value: 'highbee.dev', href: 'https://highbee.dev' },
  { label: 'GitHub', value: 'github.com/highbee808', href: CONTACT.github },
  { label: 'LinkedIn', value: 'linkedin.com/in/highbee', href: CONTACT.linkedin },
  { label: 'Based in', value: 'Lagos, Nigeria' },
]

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="break-inside-avoid">
      <h2 className="hb-label border-b border-hb-line pb-3">{title}</h2>
      <div className="mt-6">{children}</div>
    </section>
  )
}

export default function ResumePage() {
  return (
    <div className="hb min-h-screen print:min-h-0">
      <RevealObserver />
      <div className="print:hidden">
        <SiteHeader />
      </div>

      <main id="top" className="hb-container pt-10 md:pt-14 print:max-w-none print:p-0">
        <div className="flex items-center justify-between gap-4 print:hidden">
          <BackLink href="/">Home</BackLink>
          <PrintButton />
        </div>

        <article className="hb-reveal mt-8 rounded-hb-xl border border-hb-line bg-hb-surface p-6 shadow-[var(--hb-shadow-md),var(--hb-highlight)] sm:p-10 md:p-14 print:mt-0 print:rounded-none print:border-0 print:p-0 print:shadow-none">
          <header className="grid gap-10 border-b border-hb-line pb-10 md:grid-cols-12 md:gap-6 print:grid-cols-12 print:gap-6 print:pb-7">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start md:col-span-8 print:col-span-7 print:flex-row">
              <Image
                src="/images/profile-cartoon.png"
                alt="Ibrahim Lawal"
                width={96}
                height={96}
                className="size-20 shrink-0 rounded-full border border-hb-line bg-hb-muted object-cover sm:size-24"
              />
              <div>
                <h1 className="hb-display-2">
                  Ibrahim Lawal
                  <Period />
                </h1>
                <p className="hb-h3 mt-3">Founder of Highbee · Full-stack developer</p>
                <p className="hb-body mt-4 max-w-[54ch]">
                  I design and build websites, mobile apps and the systems behind them, from the first sketch to the App
                  Store. Founder of Highbee, a product studio in Lagos, and of RentRight.
                </p>
              </div>
            </div>
            <dl className="space-y-3 md:col-span-4 md:col-start-9 print:col-span-5 print:col-start-8">
              {LINKS.map((l) => (
                <div key={l.label} className="grid grid-cols-[84px_minmax(0,1fr)] items-baseline gap-3 print:grid-cols-[64px_minmax(0,1fr)]">
                  <dt className="hb-label">{l.label}</dt>
                  <dd className="hb-data min-w-0 break-words text-hb-ink">
                    {l.href ? (
                      <a
                        href={l.href}
                        {...(l.href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                        className="underline decoration-hb-line-strong underline-offset-4 transition-colors hover:decoration-hb-signal"
                      >
                        {l.value}
                      </a>
                    ) : (
                      l.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </header>

          <div className="grid gap-12 pt-10 md:grid-cols-12 md:gap-6 print:grid-cols-12 print:gap-6 print:pt-7">
            <div className="space-y-12 md:col-span-8 print:col-span-8 print:space-y-8">
              <Block title="Experience">
                <ol className="space-y-9 print:space-y-6">
                  {EXPERIENCE.map((job) => (
                    <li key={job.org} className="break-inside-avoid">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <h3 className="hb-h3">
                          {job.role}
                          <span className="text-hb-ink-3"> · {job.org}</span>
                        </h3>
                        <span className="hb-data text-hb-ink-2">{job.period}</span>
                      </div>
                      <p className="hb-body mt-2">{job.summary}</p>
                      <ul className="mt-4 space-y-2">
                        {job.points.map((point) => (
                          <li key={point} className="hb-small flex gap-3">
                            <span aria-hidden className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-hb-signal" />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ol>
              </Block>

              <Block title="Projects">
                <ul className="divide-y divide-hb-line border-b border-hb-line">
                  {PROJECTS.map((p) => (
                    <li key={p.name} className="break-inside-avoid py-5 first:pt-0">
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="hb-h3">
                          <a
                            href={p.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-1.5 transition-colors hover:text-hb-signal"
                          >
                            {p.name}
                            <ArrowUpRight className="size-4 text-hb-ink-3 transition-colors group-hover:text-hb-signal print:hidden" />
                          </a>
                        </h3>
                        <span className="hb-data hidden text-hb-ink-3 print:inline">{p.href.replace('https://', '')}</span>
                      </div>
                      <p className="hb-body mt-1.5">{p.detail}</p>
                      <p className="hb-small mt-1">{p.meta}</p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {p.tech.map((t) => (
                          <span key={t} className="hb-label rounded-full border border-hb-line px-2.5 py-1 !text-[10.5px]">
                            {t}
                          </span>
                        ))}
                      </div>
                    </li>
                  ))}
                </ul>
              </Block>
            </div>

            <aside className="space-y-12 md:col-span-4 md:col-start-9 print:col-span-4 print:col-start-9 print:space-y-8">
              <Block title="Skills">
                <div className="space-y-6">
                  {SKILLS.map((s) => (
                    <div key={s.group} className="break-inside-avoid">
                      <h3 className="text-[14px] font-semibold text-hb-ink">{s.group}</h3>
                      <p className="hb-small mt-1.5">{s.items.join(' · ')}</p>
                    </div>
                  ))}
                </div>
              </Block>

              <Block title="Education">
                <h3 className="text-[14px] font-semibold text-hb-ink">Self-taught developer</h3>
                <p className="hb-data mt-1 text-hb-ink-2">2020 – Present</p>
                <p className="hb-small mt-2">Official documentation, courses, and building real products.</p>
              </Block>

              <Block title="Studio">
                <p className="hb-small">
                  Highbee builds websites, web apps and mobile apps for founders, from idea to App Store. See the work at{' '}
                  <a
                    href="https://highbee.dev"
                    className="text-hb-ink underline decoration-hb-line-strong underline-offset-4 hover:decoration-hb-signal"
                  >
                    highbee.dev
                  </a>
                  .
                </p>
              </Block>
            </aside>
          </div>
        </article>
      </main>

      <div className="print:hidden">
        <SiteFooter />
      </div>
    </div>
  )
}
