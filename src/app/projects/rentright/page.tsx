import type { Metadata } from 'next'
import { Button, Status } from '@/components/ds/primitives'
import { AppScreen, RENTRIGHT_APP, RENTRIGHT_WEB, RentRightAppIcon, WebScreen } from '@/components/ds/rentright'
import { RentRightStory } from '@/components/ds/rentright-story'
import { JourneyRail } from '@/components/ds/journey'
import { RENTRIGHT_FACTS, RENTRIGHT_JOURNEY } from '@/components/ds/patterns'
import { CaseHeader, CaseSection, NextCase, PageShell, Points, Rows, Showcase } from '@/components/ds/page-kit'

const TITLE = 'RentRight case study'
const DESCRIPTION =
  'RentRight is a shared rent record for Nigerian landlords and tenants, on the web and on iPhone. Highbee named, registered, designed, built and launched it.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/projects/rentright' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: '/projects/rentright', type: 'article' },
  twitter: { title: TITLE, description: DESCRIPTION },
}

const PROBLEMS = [
  {
    title: 'Proof gets lost',
    detail: 'Bank alerts and chat messages are easy to lose, hard to search and easy to misread.',
  },
  {
    title: 'Records sit apart',
    detail: 'Payments, receipts and repairs end up in different places, away from the flat they belong to.',
  },
  {
    title: 'Every talk starts over',
    detail: 'With no history both sides trust, each conversation about rent starts from memory.',
  },
]

const WHAT_WE_DID = [
  { title: 'Name and brand', detail: 'The name, the mark and the type, used the same way on web, iPhone and the store listing.' },
  { title: 'Company', detail: 'Registered as RentRight Africa Technology Ltd on 4 June 2026, RC 9592671.' },
  { title: 'Product design', detail: 'One design for landlords and tenants, on the web and on iPhone, in light and dark.' },
  { title: 'Web app', detail: 'rentright.live, built with Next.js, open to every landlord and tenant.' },
  { title: 'iOS app', detail: 'Built with Expo on the same backend as the web app, and live on the App Store.' },
  {
    title: 'Backend and payments',
    detail: 'Supabase for data and sign-in, and Paystack-ready payment links. Rent still goes straight to the landlord.',
  },
  { title: 'Launch', detail: 'The domain, the App Store listing and analytics, with Android next.' },
]

// Same size shots, so the grid stays even: two landlord screens, then two tenant screens.
const WEB_SCREENS = [
  RENTRIGHT_WEB.overview,
  RENTRIGHT_WEB.records,
  RENTRIGHT_WEB.tenantPayments,
  RENTRIGHT_WEB.tenantMaintenance,
]
const APP_SCREENS = [RENTRIGHT_APP.home, RENTRIGHT_APP.units, RENTRIGHT_APP.unit, RENTRIGHT_APP.maintenance]

export default function RentRightCaseStudy() {
  return (
    <PageShell>
      <CaseHeader
        kind="Flagship · Our own company"
        icon={<RentRightAppIcon size={72} />}
        title="RentRight"
        lead="A shared rent record for Nigerian landlords and tenants. Rent payments, receipts, repairs and messages stay tied to the right unit, so nobody has to dig through WhatsApp."
        statuses={
          <>
            <Status tone="live">Live on web</Status>
            <Status tone="live">Live on App Store</Status>
            <Status tone="progress">Android next</Status>
          </>
        }
        actions={
          <>
            <Button href="https://rentright.live" external>
              Visit rentright.live
            </Button>
            <Button variant="secondary" href="https://apps.apple.com/app/id6803720232" external>
              Get the iOS app
            </Button>
          </>
        }
        facts={RENTRIGHT_FACTS}
      />

      <div className="hb-container mt-16 md:mt-24">
        <Showcase>
          <div className="relative mx-auto max-w-[1040px] pb-0 lg:pr-[14%]">
            <WebScreen
              screen={RENTRIGHT_WEB.overview}
              sizes="(min-width: 1280px) 900px, 90vw"
              preload
              className="rounded-b-none border-b-0"
            />
            <div className="absolute bottom-8 right-0 hidden w-[22%] max-w-[230px] lg:block">
              <AppScreen screen={RENTRIGHT_APP.home} width={230} />
            </div>
          </div>
        </Showcase>
      </div>

      <CaseSection
        index="01"
        label="The problem"
        title="Rent lived in WhatsApp"
        lead="Landlords tracked rent through WhatsApp, bank alerts, notebooks and memory. When a payment was questioned, there was no record both sides could point to."
      >
        <Points items={PROBLEMS} />
      </CaseSection>

      <CaseSection
        index="02"
        label="The product"
        title="One record for every unit"
        lead="Landlord and tenant see the same history. Each payment, receipt, repair and message stays with the flat it belongs to."
      >
        <RentRightStory />
      </CaseSection>

      <CaseSection
        index="03"
        label="What we did"
        title="Everything, from the name up"
        lead="RentRight is the studio's own company, so we took it through every step we offer clients."
      >
        <Rows rows={WHAT_WE_DID} />
      </CaseSection>

      <CaseSection
        index="04"
        label="Screens"
        title="Web and iPhone, light and dark"
        lead="Real screens from the live product, captured on demo accounts. Switch the site theme to see the other mode."
      >
        <div className="grid gap-6 md:grid-cols-2 md:gap-8">
          {WEB_SCREENS.map((screen, i) => (
            <figure key={screen.src} className="hb-reveal" style={{ transitionDelay: `${(i % 2) * 80}ms` }}>
              <WebScreen screen={screen} sizes="(min-width: 768px) 45vw, 92vw" />
              <figcaption className="hb-small mt-4 max-w-[52ch]">{screen.alt}</figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-6 grid grid-cols-2 gap-6 rounded-hb-xl border border-hb-line bg-hb-muted p-6 sm:p-10 md:mt-8 lg:grid-cols-4 lg:gap-8">
          {APP_SCREENS.map((screen, i) => (
            <figure key={screen.src} className="hb-reveal" style={{ transitionDelay: `${i * 70}ms` }}>
              <AppScreen screen={screen} width={240} className="mx-auto" />
              <figcaption className="hb-small mx-auto mt-5 max-w-[30ch] text-center">{screen.alt}</figcaption>
            </figure>
          ))}
        </div>
      </CaseSection>

      <CaseSection index="05" label="So far" title="Live, and still shipping">
        <JourneyRail milestones={RENTRIGHT_JOURNEY} />
      </CaseSection>

      <NextCase
        href="/projects/launchkit"
        name="LaunchKit"
        summary="A free legal document generator with 31 document types, and the work it took to make it smooth on Safari."
      />
    </PageShell>
  )
}
