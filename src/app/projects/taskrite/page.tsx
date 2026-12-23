import type { Metadata } from 'next'
import { Button, Status } from '@/components/ds/primitives'
import { Screenshot, WebScreen } from '@/components/ds/rentright'
import { TASKRITE_SCREENS, TASKRITE_URL } from '@/components/ds/taskrite'
import { CaseHeader, CaseSection, NextCase, PageShell, Points, Rows, Showcase } from '@/components/ds/page-kit'

const TITLE = 'TaskRite case study'
const DESCRIPTION =
  'TaskRite is Highbee’s own AI task manager. Describe what you need to do, and it asks the right questions and breaks the work into clear subtasks.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/projects/taskrite' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: '/projects/taskrite', type: 'article' },
  twitter: { title: TITLE, description: DESCRIPTION },
}

const FACTS = [
  { label: 'Web app', value: 'trytaskrite.com', href: TASKRITE_URL },
  { label: 'AI', value: 'Claude, by Anthropic' },
  { label: 'Sign-in', value: 'Magic link, no password' },
  { label: 'Plans', value: 'Free and Pro' },
  { label: 'Themes', value: 'Light and dark' },
  { label: 'Stack', value: 'Next.js · Supabase · Claude' },
]

const STEPS = [
  { title: 'Describe it', detail: 'Type a task, say it out loud, or start with AI and talk the idea through.' },
  {
    title: 'Break it down',
    detail: 'TaskRite asks a few clarifying questions, then suggests subtasks you can add with one click.',
  },
  { title: 'Get it done', detail: 'Drag tasks across the board from to do to complete, and watch the progress bar fill.' },
]

const FEATURES = [
  { title: 'Help mode', detail: 'Open a chat inside any step and get guidance for that step, without leaving the board.' },
  { title: 'Web search', detail: 'When a question needs current information, the assistant can look it up while it helps you plan.' },
  { title: 'Voice input', detail: 'Tap the microphone and speak. The task is written for you.' },
  { title: 'Notes', detail: 'Every task has a place for links, ideas and context, and the scratchpad saves as you type.' },
]

export default function TaskRiteCaseStudy() {
  return (
    <PageShell>
      <CaseHeader
        kind="AI web app · Our own project"
        title="TaskRite"
        lead="Our own task manager, built to help you start. Describe what you need to do, and it asks the right questions and breaks the work into clear subtasks."
        statuses={<Status tone="live">Live on web</Status>}
        actions={
          <Button href={TASKRITE_URL} external>
            Visit TaskRite
          </Button>
        }
        facts={FACTS}
      />

      <div className="hb-container mt-16 md:mt-24">
        <Showcase>
          <WebScreen
            screen={TASKRITE_SCREENS.home}
            url="trytaskrite.com"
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
        title="From one line to a plan"
        lead="Big tasks stall because the first step isn't clear. TaskRite finds it in a short conversation."
      >
        <Points items={STEPS} />
      </CaseSection>

      <CaseSection
        index="02"
        label="In the workspace"
        title="Help where the work is"
        lead="The task, its subtasks and the assistant share one screen, so asking for help never means switching apps."
      >
        <div className="hb-reveal overflow-hidden rounded-hb-lg border border-hb-line bg-hb-muted shadow-[var(--hb-shadow-lg)]">
          <Screenshot screen={TASKRITE_SCREENS.workspace} sizes="(min-width: 1280px) 1200px, 92vw" />
        </div>
        <p className="hb-small mt-4">The walkthrough on TaskRite&apos;s own home page.</p>
        <Rows rows={FEATURES} numbered={false} className="mt-14 md:mt-20" />
      </CaseSection>

      <NextCase
        href="/projects/cosign"
        name="CoSign"
        summary="A web app for creator groups, and the Chrome extension that works beside it."
      />
    </PageShell>
  )
}
