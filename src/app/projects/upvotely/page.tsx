'use client'

import { ThumbsUp, Moon, BarChart3, MessageSquare, Clock, Shield, Palette, Type, MousePointer2, Zap, Sparkles, Box } from 'lucide-react'
import {
  CaseStudyShell,
  CaseHero,
  CaseSection,
  CaseGrid,
  CaseCard,
  CaseOutcome,
  CaseCTA,
} from '@/components/case-study/case-study'
import { FadeUp } from '@/components/ui/reveal'

const stats = [
  { value: 'Real-time', label: 'Voting' },
  { value: 'Dark/Light', label: 'Themes' },
  { value: '60fps', label: 'Animations' },
  { value: '100%', label: 'Responsive' },
]

const designPrinciples = [
  { icon: Palette, title: 'Editorial Design', description: 'Sharp geometric shadows, minimal radius, vermillion accents against warm tones.' },
  { icon: Type, title: 'Intentional Typography', description: 'Instrument Serif paired with Satoshi for contemporary yet timeless contrast.' },
  { icon: MousePointer2, title: 'Interaction Design', description: 'Sliding fill buttons, lifting cards, spring-physics vote counts.' },
  { icon: Zap, title: 'Performance-First', description: 'All animations at 60fps using GPU-accelerated CSS transforms.' },
]

const features = [
  { icon: ThumbsUp, title: 'Real-time Voting', description: 'Optimistic UI updates with database sync and rollback on error.' },
  { icon: Moon, title: 'Theme Support', description: 'Full dark & light mode with smooth transitions.' },
  { icon: BarChart3, title: 'Animated Counter', description: 'Scroll-triggered counting animation with live simulation.' },
  { icon: MessageSquare, title: 'Feature Submission', description: 'Modal form with real-time validation and character counting.' },
  { icon: Clock, title: 'Status Workflow', description: 'Visual tracking from Planned to In Progress to Shipped.' },
  { icon: Shield, title: 'Duplicate Prevention', description: 'Smart localStorage tracking to prevent repeat votes.' },
]

const highlights = [
  { icon: Sparkles, title: 'Optimistic Updates', description: 'Vote counts update instantly with database sync and automatic rollback on error.' },
  { icon: Box, title: 'Spring Physics', description: 'Framer Motion spring animations on vote counts create satisfying, natural interactions.' },
  { icon: Shield, title: 'Vote Protection', description: 'localStorage tracking prevents duplicate votes while keeping the experience frictionless.' },
]

export default function UpvotelyCaseStudy() {
  return (
    <CaseStudyShell>
      <CaseHero
        title="Upvotely"
        tagline="Premium feature voting"
        description="A feature voting platform with editorial design, helping product teams collect feedback, prioritize requests, and build transparent roadmaps."
        liveUrl="https://upvotely.highbee.dev"
        tech={['Next.js 14', 'React 18', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Supabase', 'Radix UI']}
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

      <CaseSection index="03" label="Technical" title="Implementation" accent="highlights">
        <CaseGrid cols={3}>
          {highlights.map((h, i) => (
            <FadeUp key={h.title} delay={i * 0.05}>
              <CaseCard icon={h.icon} title={h.title} description={h.description} />
            </FadeUp>
          ))}
        </CaseGrid>
      </CaseSection>

      <CaseSection index="04" label="Results" title="The" accent="outcome">
        <CaseOutcome
          summary="A polished, production-grade platform that shows what's possible when design and engineering work together — the editorial aesthetic creates immediate differentiation."
          metrics={[
            { value: '60fps', label: 'Animations' },
            { value: 'SSR', label: 'Rendered' },
            { value: '2', label: 'Themes' },
            { value: 'A11y', label: 'Accessible' },
          ]}
        />
      </CaseSection>

      <CaseCTA
        title="Want a board like this?"
        description="I design and build polished product surfaces — feedback boards, dashboards, and marketing sites with real motion."
        liveUrl="https://upvotely.highbee.dev"
        liveLabel="View Upvotely"
      />
    </CaseStudyShell>
  )
}
