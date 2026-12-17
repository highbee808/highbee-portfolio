import type { Metadata } from 'next'
import { Button, Period, SectionLabel } from '@/components/ds/primitives'
import { PageShell } from '@/components/ds/page-kit'

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false },
}

export default function NotFound() {
  return (
    <PageShell>
      <section className="hb-container pb-10 pt-16 md:pt-24">
        <SectionLabel index="404">Not found</SectionLabel>
        <h1 className="hb-display-1 mt-10">
          Nothing here
          <Period />
        </h1>
        <p className="hb-lead mt-8 max-w-[44ch]">This page doesn&apos;t exist, or it has moved.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button size="lg" href="/">
            Back to the homepage
          </Button>
          <Button size="lg" variant="secondary" href="/projects">
            See the work
          </Button>
        </div>
      </section>
    </PageShell>
  )
}
