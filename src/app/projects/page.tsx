import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Github } from 'lucide-react'
import { Button, Period, SectionLabel, Status } from '@/components/ds/primitives'
import { AppScreen, RENTRIGHT_APP, RENTRIGHT_WEB, RentRightAppIcon, WebScreen } from '@/components/ds/rentright'
import { OPEN_SOURCE } from '@/components/ds/patterns'
import { PageShell } from '@/components/ds/page-kit'

const TITLE = 'Work'
const DESCRIPTION =
  'Work by Highbee: RentRight, our own rent records company on the web and the App Store, and the open-source tools LaunchKit and Upvotely.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/projects' },
  openGraph: { title: 'Work by Highbee', description: DESCRIPTION, url: '/projects', type: 'website' },
  twitter: { title: 'Work by Highbee', description: DESCRIPTION },
}

export default function WorkPage() {
  return (
    <PageShell>
      <header className="hb-container pt-10 md:pt-14">
        <SectionLabel>Work</SectionLabel>
        <h1 className="hb-display-1 mt-8">
          Built, shipped
          <br />
          and live
          <Period />
        </h1>
        <p className="hb-lead mt-8 max-w-[50ch]">
          Our own company, from a name on paper to the App Store, and the free tools we&apos;ve released along the way.
        </p>
      </header>

      {/* RentRight, the flagship: the whole card opens the case study */}
      <section className="hb-container mt-16 md:mt-24">
        <article className="hb-reveal group relative grid overflow-hidden rounded-hb-xl border border-hb-line bg-hb-muted lg:grid-cols-12">
          <div className="flex flex-col p-7 md:p-12 lg:col-span-5">
            <RentRightAppIcon size={60} />
            <p className="hb-label mt-9">Flagship · Our own company</p>
            <h2 className="hb-display-2 mt-4">
              <Link
                href="/projects/rentright"
                className="transition-colors duration-500 ease-hb after:absolute after:inset-0 after:z-10 group-hover:text-hb-signal"
              >
                RentRight
              </Link>
              <Period />
            </h2>
            <p className="hb-lead mt-5 max-w-[40ch]">
              A shared rent record for Nigerian landlords and tenants, on the web and on iPhone.
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              <Status tone="live">Live on web</Status>
              <Status tone="live">Live on App Store</Status>
            </div>
            <span className="mt-auto inline-flex items-center gap-2 pt-12 text-[15px] font-medium text-hb-ink">
              Read the case study
              <ArrowRight className="size-4 text-hb-signal transition-transform duration-300 ease-hb group-hover:translate-x-1" />
            </span>
          </div>
          <div className="relative h-[360px] sm:h-[420px] lg:col-span-7 lg:h-auto lg:min-h-[560px]">
            {/* Phones get the iPhone app; from sm up the web app takes over */}
            <div className="absolute left-1/2 top-0 w-[230px] -translate-x-1/2 sm:hidden">
              <AppScreen screen={RENTRIGHT_APP.home} width={230} />
            </div>
            <WebScreen
              screen={RENTRIGHT_WEB.overview}
              sizes="(min-width: 1024px) 900px, 140vw"
              preload
              className="absolute left-7 top-0 hidden w-[900px] transition-transform duration-700 ease-hb group-hover:-translate-y-1.5 sm:block md:left-12 lg:top-12"
            />
            <div className="absolute bottom-[-56px] left-[4%] hidden w-[190px] transition-transform duration-700 ease-hb group-hover:-translate-y-3 lg:block">
              <AppScreen screen={RENTRIGHT_APP.home} width={190} />
            </div>
          </div>
        </article>
      </section>

      <section className="hb-container pt-[var(--hb-section)]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="hb-label">Open source</p>
            <h2 className="hb-h1 mt-4">Free tools from the studio</h2>
          </div>
          <p className="hb-small max-w-[36ch]">Use them, read the code, or send a pull request.</p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 md:gap-8">
          {OPEN_SOURCE.map((project, i) => (
            <article
              key={project.name}
              className="hb-reveal group relative flex flex-col overflow-hidden rounded-hb-xl border border-hb-line bg-hb-muted"
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <div className="relative h-[230px] overflow-hidden sm:h-[300px]">
                <WebScreen
                  screen={project.screen}
                  url={project.live.replace('https://', '')}
                  sizes="(min-width: 768px) 640px, 120vw"
                  className="absolute left-6 top-6 w-[calc(100%-1.5rem)] transition-transform duration-700 ease-hb group-hover:-translate-y-1.5 sm:w-[600px] md:left-8 md:top-8 md:w-[680px]"
                />
              </div>
              <div className="flex flex-1 flex-col border-t border-hb-line bg-hb-surface p-6 md:p-8">
                <h3 className="hb-h1">
                  <Link
                    href={project.href}
                    className="transition-colors duration-500 ease-hb after:absolute after:inset-0 after:z-10 group-hover:text-hb-signal"
                  >
                    {project.name}
                  </Link>
                </h3>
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
              </div>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  )
}
