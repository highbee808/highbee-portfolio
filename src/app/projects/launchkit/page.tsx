import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { Button, Status } from '@/components/ds/primitives'
import { WebScreen } from '@/components/ds/rentright'
import { LAUNCHKIT_SCREENS } from '@/components/ds/open-source'
import { CaseHeader, CaseSection, NextCase, PageShell, Points, Rows, Showcase } from '@/components/ds/page-kit'

const TITLE = 'LaunchKit case study'
const DESCRIPTION =
  'LaunchKit is a free, open-source legal document generator by Highbee: 31 document types, made in the browser, with no account.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/projects/launchkit' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: '/projects/launchkit', type: 'article' },
  twitter: { title: TITLE, description: DESCRIPTION },
}

const FACTS = [
  { label: 'Documents', value: '31 templates in 8 categories' },
  { label: 'Export', value: 'Markdown, HTML or copy' },
  { label: 'Account', value: 'None needed' },
  { label: 'Cost', value: 'Free' },
  { label: 'Stack', value: 'Next.js · TypeScript · Framer Motion · Radix UI' },
  { label: 'Code', value: 'github.com/highbee808/launchkit', href: 'https://github.com/highbee808/launchkit' },
]

const STEPS = [
  {
    title: 'Pick a document',
    detail:
      'Thirty-one templates across legal, privacy, business, compliance, SaaS, e-commerce, community, and contracts and HR.',
  },
  {
    title: 'Answer a short form',
    detail: 'The form asks for your business details, and the document is written around them.',
  },
  {
    title: 'Download or copy',
    detail: 'Save it as Markdown or HTML, or copy it. Past documents stay in your browser under Generated.',
  },
]

const SAFARI = [
  {
    title: 'Animations stuttered',
    detail: (
      <>
        Moving elements get their own GPU layer with <Code>translate3d(0, 0, 0)</Code> and{' '}
        <Code>backface-visibility: hidden</Code>.
      </>
    ),
  },
  {
    title: 'Blurred cards flickered',
    detail: (
      <>
        <Code>isolation: isolate</Code> gives each frosted card its own stacking context, which stops WebKit redrawing
        it.
      </>
    ),
  },
  {
    title: 'Accordions jumped',
    detail: 'A dedicated accordion fix for the way WebKit animates height.',
  },
  {
    title: 'Late content missed the fixes',
    detail: (
      <>
        A <Code>MutationObserver</Code> applies the same fixes to anything rendered after the page loads.
      </>
    ),
  },
]

function Code({ children }: { children: ReactNode }) {
  return <code className="rounded-[5px] bg-hb-muted px-1.5 py-0.5 font-hb-mono text-[0.86em] text-hb-ink">{children}</code>
}

const LAYERS = [
  { title: 'Styles', detail: 'Fix classes for GPU layers, blur, accordions and scrolling.', meta: 'safari-performance.css' },
  { title: 'Runtime', detail: 'Detects Safari and iOS, tags the page, and watches for new content.', meta: 'safari.ts' },
  { title: 'Motion', detail: 'Framer Motion wrappers with Safari-safe timing.', meta: 'motion.tsx' },
]

export default function LaunchKitCaseStudy() {
  return (
    <PageShell>
      <CaseHeader
        kind="Open source tool"
        title="LaunchKit"
        lead="A free legal document generator. Pick one of 31 documents, answer a short form, and take it away as Markdown or HTML. No account, no cost."
        statuses={
          <>
            <Status tone="live">Live</Status>
            <Status>Open source</Status>
          </>
        }
        actions={
          <>
            <Button href="https://launchkit.highbee.dev" external>
              Open LaunchKit
            </Button>
            <Button variant="secondary" href="https://github.com/highbee808/launchkit" external>
              Read the code
            </Button>
          </>
        }
        facts={FACTS}
      />

      <div className="hb-container mt-16 md:mt-24">
        <Showcase>
          <WebScreen
            screen={LAUNCHKIT_SCREENS.home}
            url="launchkit.highbee.dev"
            sizes="(min-width: 1280px) 1040px, 92vw"
            preload
            className="mx-auto max-w-[1040px] rounded-b-none border-b-0"
          />
        </Showcase>
      </div>

      <CaseSection
        index="01"
        label="How it works"
        title="Pick, fill in, download"
        lead="Most founders need a privacy policy and terms before they can launch. LaunchKit writes them in a few minutes, for free."
      >
        <Points items={STEPS} />
        <div className="hb-reveal mt-14 md:mt-20">
          <WebScreen
            screen={LAUNCHKIT_SCREENS.documents}
            url="launchkit.highbee.dev/documents"
            sizes="(min-width: 1280px) 1200px, 92vw"
          />
        </div>
      </CaseSection>

      <CaseSection
        index="02"
        label="The Safari problem"
        title="Smooth on iPhone too"
        lead="Testing on iPhone showed stuttering animations, flickering blur and jumping accordions. The fixes became a small kit in three layers, switched on only for Safari and iOS, so other browsers run untouched."
      >
        <Rows rows={SAFARI} />
        <div className="mt-14 md:mt-20">
          <p className="hb-label">The kit, in three layers</p>
          <Points items={LAYERS} className="mt-6" />
        </div>
      </CaseSection>

      <NextCase
        href="/projects/upvotely"
        name="Upvotely"
        summary="A feature voting board, built as a template that can ship open source or as a private download."
      />
    </PageShell>
  )
}
