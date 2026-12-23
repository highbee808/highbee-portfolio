import type { Metadata } from 'next'
import { Button, Status } from '@/components/ds/primitives'
import { WebScreen } from '@/components/ds/rentright'
import { COSIGN_EXTENSION_URL, COSIGN_SCREENS, COSIGN_URL } from '@/components/ds/cosign'
import { CaseHeader, CaseSection, NextCase, PageShell, Points, Rows, Showcase } from '@/components/ds/page-kit'

const TITLE = 'CoSign case study'
const DESCRIPTION =
  'CoSign is a web app by Highbee that helps creator groups see who is taking part, with a companion Chrome extension that checks it for them.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/projects/cosign' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: '/projects/cosign', type: 'article' },
  twitter: { title: TITLE, description: DESCRIPTION },
}

const FACTS = [
  { label: 'Web app', value: 'icosigned.vercel.app', href: COSIGN_URL },
  { label: 'Extension', value: 'Chrome Web Store', href: COSIGN_EXTENSION_URL },
  { label: 'Stage', value: 'Beta' },
  { label: 'Built', value: 'Feb to Mar 2026' },
  { label: 'Themes', value: 'Light and dark' },
  { label: 'Stack', value: 'Next.js · Supabase · Chrome extension' },
]

const STEPS = [
  { title: 'Join a group', detail: 'Groups are private, and members come in with an invite.' },
  { title: 'Share a post', detail: 'A member adds a link to their post, and it joins the group’s list to catch up on.' },
  { title: 'See who took part', detail: 'The group sees each member’s activity, instead of keeping track in chat messages.' },
]

const BUILD = [
  {
    title: 'The web app',
    detail: 'Groups, catch-up lists and activity charts, built in Next.js with Supabase for sign-in and data. New activity appears without a refresh.',
  },
  {
    title: 'The Chrome extension',
    detail: 'It notices when a member likes, comments on or shares a post their group is following, and reports it to CoSign.',
  },
  {
    title: 'Checked or self-reported',
    detail: 'CoSign keeps activity the extension has checked apart from activity a member logged by hand.',
  },
  {
    title: 'Short-lived local data',
    detail: 'The extension keeps its own copy in the browser for up to 48 hours, then clears it.',
  },
]

export default function CoSignCaseStudy() {
  return (
    <PageShell>
      <CaseHeader
        kind="Web app and Chrome extension"
        title="CoSign"
        lead="A web app that helps creator groups see who is taking part, with a companion Chrome extension that checks it for them."
        statuses={
          <>
            <Status tone="live">Live on web</Status>
            <Status tone="live">Chrome Web Store</Status>
          </>
        }
        actions={
          <>
            <Button href={COSIGN_URL} external>
              Visit CoSign
            </Button>
            <Button variant="secondary" href={COSIGN_EXTENSION_URL} external>
              See the extension
            </Button>
          </>
        }
        facts={FACTS}
      />

      <div className="hb-container mt-16 md:mt-24">
        <Showcase>
          <WebScreen
            screen={COSIGN_SCREENS.home}
            url="icosigned.vercel.app"
            sizes="(min-width: 1280px) 1040px, 92vw"
            preload
            className="mx-auto max-w-[1040px] rounded-b-none border-b-0"
          />
        </Showcase>
        <p className="hb-small mt-4">The live site, in the same theme as this page.</p>
      </div>

      <CaseSection
        index="01"
        label="How it works"
        title="Everyone sees who shows up"
        lead="Creator groups often run on chat threads, where nobody can tell who joined in. CoSign puts it on one shared record."
      >
        <Points items={STEPS} />
      </CaseSection>

      <CaseSection
        index="02"
        label="The build"
        title="Two apps, one record"
        lead="A web app and a browser extension are separate pieces of software. The work was in making them agree on what happened."
      >
        <Rows rows={BUILD} numbered={false} />
      </CaseSection>

      <NextCase
        href="/projects/launchkit"
        name="LaunchKit"
        summary="A free legal document generator with 31 document types, and the work it took to make it smooth on Safari."
      />
    </PageShell>
  )
}
