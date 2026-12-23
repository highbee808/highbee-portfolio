import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Period, SectionLabel, Status } from '@/components/ds/primitives'
import { AppScreen, RENTRIGHT_APP, RENTRIGHT_WEB, RentRightAppIcon, WebScreen } from '@/components/ds/rentright'
import { OPEN_SOURCE, PRODUCTS, ProjectCards } from '@/components/ds/patterns'
import { PageShell } from '@/components/ds/page-kit'

const TITLE = 'Work'
const DESCRIPTION =
  'Work by Highbee: RentRight, our own rent records company on the web and the App Store, TaskRite, our own AI task manager, CoSign, a web app and Chrome extension for creator groups, and the open-source tools LaunchKit and Upvotely.'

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
          Our own company, from a name on paper to the App Store, two more apps we&apos;ve built, and the free tools
          we&apos;ve released along the way.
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

      <section className="hb-container mt-6 md:mt-8">
        <ProjectCards projects={PRODUCTS} as="h2" />
      </section>

      <section className="hb-container pt-[var(--hb-section)]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="hb-label">Open source</p>
            <h2 className="hb-h1 mt-4">Free tools from the studio</h2>
          </div>
          <p className="hb-small max-w-[36ch]">Use them, read the code, or send a pull request.</p>
        </div>

        <div className="mt-10">
          <ProjectCards projects={OPEN_SOURCE} />
        </div>
      </section>
    </PageShell>
  )
}
