import type { Metadata } from 'next'
import { Button, Status } from '@/components/ds/primitives'
import { WebScreen } from '@/components/ds/rentright'
import { UPVOTELY_SCREENS } from '@/components/ds/open-source'
import { CaseHeader, CaseSection, NextCase, PageShell, Points, Rows, Showcase } from '@/components/ds/page-kit'

const TITLE = 'Upvotely case study'
const DESCRIPTION =
  'Upvotely is an open-source feature voting board by Highbee. Users post requests and vote, and the team marks what is planned, in progress and shipped.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/projects/upvotely' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: '/projects/upvotely', type: 'article' },
  twitter: { title: TITLE, description: DESCRIPTION },
}

const FACTS = [
  { label: 'Board', value: 'Requests, votes and statuses' },
  { label: 'Data', value: 'Supabase (Postgres)' },
  { label: 'Themes', value: 'Light and dark' },
  { label: 'Ships as', value: 'Open source or private download' },
  { label: 'Stack', value: 'Next.js · Supabase · Framer Motion' },
  { label: 'Code', value: 'github.com/highbee808/upvotely', href: 'https://github.com/highbee808/upvotely' },
]

const STEPS = [
  { title: 'Post a request', detail: 'Anyone can send in an idea with a short description.' },
  { title: 'Vote', detail: 'Votes push the most wanted requests to the top of the board.' },
  { title: 'Ship', detail: 'Each request carries a status: planned, in progress or shipped.' },
]

const MODES = [
  {
    title: 'Open source',
    detail: 'The board links to the GitHub repo, and anyone can fork it or download the code. This is how it runs today.',
  },
  {
    title: 'Private download',
    detail: 'The same build offers a ZIP download behind an access code, to share with paying clients.',
  },
  {
    title: 'One switch',
    detail: 'A single setting in the config moves every button, label and message from one mode to the other.',
  },
]

export default function UpvotelyCaseStudy() {
  return (
    <PageShell>
      <CaseHeader
        kind="Open source template"
        title="Upvotely"
        lead="A feature voting board for product teams. Users post requests and vote, and the team marks each one planned, in progress or shipped."
        statuses={
          <>
            <Status tone="live">Live demo</Status>
            <Status>Open source</Status>
          </>
        }
        actions={
          <>
            <Button href="https://upvotely.highbee.dev" external>
              Try the demo
            </Button>
            <Button variant="secondary" href="https://github.com/highbee808/upvotely" external>
              Read the code
            </Button>
          </>
        }
        facts={FACTS}
      />

      <div className="hb-container mt-16 md:mt-24">
        <Showcase>
          <WebScreen
            screen={UPVOTELY_SCREENS.board}
            url="upvotely.highbee.dev"
            sizes="(min-width: 1280px) 1040px, 92vw"
            preload
            className="mx-auto max-w-[1040px] rounded-b-none border-b-0"
          />
        </Showcase>
        <p className="hb-small mt-4">The live demo board, in the same theme as this page.</p>
      </div>

      <CaseSection
        index="01"
        label="How it works"
        title="Post, vote, ship"
        lead="A public board turns scattered feedback into a ranked list, and shows users that their ideas move."
      >
        <Points items={STEPS} />
      </CaseSection>

      <CaseSection
        index="02"
        label="Built to hand over"
        title="One switch, two ways to ship"
        lead="Upvotely was built as a template. The same code runs as an open-source repo or as a private download for clients."
      >
        <Rows rows={MODES} numbered={false} />
      </CaseSection>

      <NextCase
        href="/projects/rentright"
        name="RentRight"
        summary="Our own company: a shared rent record for landlords and tenants, live on the web and the App Store."
      />
    </PageShell>
  )
}
