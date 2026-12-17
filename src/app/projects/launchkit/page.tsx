'use client'

import { FileText, Shield, Zap, Download, Globe, Smartphone, Palette, Layers, Sparkles, Code2 } from 'lucide-react'
import {
  CaseStudyShell,
  CaseHero,
  CaseSection,
  CaseGrid,
  CaseCard,
  CaseRows,
  CaseOutcome,
  CaseCTA,
} from '@/components/case-study/case-study'
import { FadeUp } from '@/components/ui/reveal'

const stats = [
  { value: '15', label: 'Documents' },
  { value: '<60s', label: 'Generation' },
  { value: '60fps', label: 'Animations' },
  { value: 'PWA', label: 'Installable' },
]

const designPrinciples = [
  { icon: Palette, title: 'Spotify-Inspired Theme', description: 'Dark background with signature green accents. A premium feel without the premium price.' },
  { icon: Layers, title: 'Glass Morphism', description: 'Frosted glass cards with backdrop blur, subtle borders, and layered shadows for depth.' },
  { icon: Sparkles, title: 'Polished Animations', description: 'Staggered fade-ins, press-scale interactions, and smooth transitions throughout.' },
  { icon: Code2, title: 'DM Sans + Instrument Serif', description: 'Clean sans-serif body paired with editorial italic serif for headlines.' },
]

const features = [
  { icon: FileText, title: '15 Document Types', description: 'Privacy policies, terms of service, NDAs, GDPR checklists, and more.' },
  { icon: Shield, title: 'GDPR & CCPA Ready', description: 'All templates designed for compliance with major privacy regulations.' },
  { icon: Zap, title: 'Instant Generation', description: 'Client-side processing means documents generate in under 60 seconds.' },
  { icon: Download, title: 'Multiple Exports', description: 'Download as Markdown, HTML, or copy directly to clipboard.' },
  { icon: Globe, title: 'No Account Required', description: 'Generate unlimited documents without signup or payment.' },
  { icon: Smartphone, title: 'PWA Support', description: 'Install as an app on iOS and Android for quick access.' },
]

const safariChallenges = [
  { problem: 'Animation lag', solution: 'GPU acceleration via translate3d(0,0,0) and backface-visibility: hidden.' },
  { problem: 'Backdrop-blur flickering', solution: 'isolation: isolate creates a new stacking context, fixing WebKit rendering.' },
  { problem: 'Accordion height bugs', solution: 'Switched from CSS max-height transitions to conditional rendering.' },
  { problem: 'Dynamic content issues', solution: 'A MutationObserver auto-fixes elements added after the initial render.' },
]

const architecture = [
  { layer: '1. CSS layer', file: 'safari-performance.css', note: 'GPU acceleration classes (.gpu-boost, .blur-fix) with translate3d and isolation.' },
  { layer: '2. Runtime layer', file: 'safari.ts', note: 'Browser detection + MutationObserver to auto-fix dynamically rendered elements.' },
  { layer: '3. Component layer', file: 'motion.tsx', note: 'Safari-safe Framer Motion wrappers with adjusted timing and GPU hints.' },
]

export default function LaunchKitCaseStudy() {
  return (
    <CaseStudyShell>
      <CaseHero
        title="LaunchKit"
        tagline="Legal document generator"
        description="A free, premium legal document generator with a Spotify-inspired dark theme. Generate privacy policies, terms of service, and 13 other document types in under 60 seconds."
        liveUrl="https://launchkit.highbee.dev"
        tech={['Next.js 14', 'React 18', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Radix UI', 'PWA']}
        stats={stats}
      />

      <CaseSection index="01" label="Approach" title="Design" accent="philosophy">
        <CaseGrid cols={2}>
          {designPrinciples.map((p, i) => (
            <FadeUp key={p.title} delay={i * 0.06}>
              <CaseCard icon={p.icon} title={p.title} description={p.description} />
            </FadeUp>
          ))}
        </CaseGrid>
      </CaseSection>

      <CaseSection index="02" label="Features" title="Key" accent="capabilities">
        <CaseGrid cols={3}>
          {features.map((f, i) => (
            <FadeUp key={f.title} delay={i * 0.05}>
              <CaseCard icon={f.icon} title={f.title} description={f.description} />
            </FadeUp>
          ))}
        </CaseGrid>
      </CaseSection>

      <CaseSection
        index="03"
        label="Technical deep dive"
        title="The Safari"
        accent="challenge"
        intro="During testing I found severe performance issues on Safari and iOS — animations stuttered, backdrop-blur flickered, and accordions broke. Here's how I fixed it."
      >
        <CaseRows rows={safariChallenges} />
        <FadeUp className="mt-10">
          <div className="rounded-3xl border border-line p-6 md:p-10 bg-gradient-to-br from-brand/[0.08] to-transparent">
            <h3 className="font-display text-xl font-semibold tracking-tight text-ink mb-8">
              Three-part solution architecture
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {architecture.map((a) => (
                <div key={a.layer}>
                  <p className="text-brand text-sm font-medium mb-2">{a.layer}</p>
                  <p className="font-mono text-xs text-ink/40 mb-2">{a.file}</p>
                  <p className="text-sm text-ink/55 leading-relaxed">{a.note}</p>
                </div>
              ))}
            </div>
          </div>
        </FadeUp>
      </CaseSection>

      <CaseSection index="04" label="Results" title="The" accent="outcome">
        <CaseOutcome
          summary="A polished, production-grade legal document generator built in two weeks. The Safari work produced a reusable Performance Starter Kit that drops into any future project."
          metrics={[
            { value: '2wk', label: 'Build time' },
            { value: '0', label: 'Safari bugs' },
            { value: '15', label: 'Doc types' },
            { value: 'Free', label: 'Cost' },
          ]}
        />
      </CaseSection>

      <CaseCTA
        title="Need a custom web app?"
        description="I build fast, polished web apps with attention to detail — cross-browser compatibility and mobile optimization included."
        liveUrl="https://launchkit.highbee.dev"
        liveLabel="View LaunchKit"
      />
    </CaseStudyShell>
  )
}
