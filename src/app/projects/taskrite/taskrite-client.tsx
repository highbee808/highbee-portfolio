'use client'

import {
  Brain, MessageSquare, Target, Users, Clock, Sparkles,
  Layers, Workflow, Shield,
} from 'lucide-react'
import {
  CaseStudyShell,
  CaseHero,
  CaseSection,
  CaseGrid,
  CaseCard,
  CasePanel,
  CaseRows,
  CaseOutcome,
  CaseCTA,
} from '@/components/case-study/case-study'
import { FadeUp } from '@/components/ui/reveal'

const stats = [
  { value: '27', label: 'DB migrations' },
  { value: '09', label: 'AI agents' },
  { value: '50+', label: 'Components' },
  { value: '100%', label: 'TypeScript' },
]

const features = [
  { icon: Brain, title: 'AI Task Breakdown', description: 'Intelligent decomposition of complex goals into actionable subtasks.' },
  { icon: MessageSquare, title: 'Multi-Phase Conversations', description: 'Guided conversations that adapt based on task type and context.' },
  { icon: Target, title: 'Goal Tracking', description: 'Visual progress tracking with milestone celebrations.' },
  { icon: Users, title: '9 Specialized Agents', description: 'Different AI personas for planning, motivation, and coaching.' },
  { icon: Clock, title: 'Context Awareness', description: 'Remembers conversations and adapts recommendations.' },
  { icon: Sparkles, title: 'Smart Suggestions', description: 'Proactive task suggestions based on patterns.' },
]

const challenges = [
  { problem: 'Managing complex AI conversation state', solution: 'A multi-phase conversation system with state machines for seamless context switching.' },
  { problem: 'Real-time updates across components', solution: 'A custom subscription system using Supabase realtime with React context.' },
  { problem: 'Scaling AI costs', solution: 'A tiered caching strategy that cut API calls 60% while maintaining quality.' },
]

export default function TaskRiteCaseStudy() {
  return (
    <CaseStudyShell>
      <CaseHero
        title="TaskRite"
        tagline="AI-powered task management"
        description="Transforms complex goals into actionable steps through intelligent conversation — powered by 9 specialized AI agents."
        liveUrl="https://trytaskrite.com"
        tech={['Next.js 15', 'TypeScript', 'Claude AI', 'Supabase', 'Tailwind CSS', 'Framer Motion']}
        stats={stats}
      />

      <CaseSection index="01" label="Features" title="Key" accent="capabilities">
        <CaseGrid cols={3}>
          {features.map((f, i) => (
            <FadeUp key={f.title} delay={i * 0.05}>
              <CaseCard icon={f.icon} title={f.title} description={f.description} />
            </FadeUp>
          ))}
        </CaseGrid>
      </CaseSection>

      <CaseSection index="02" label="Architecture" title="System" accent="design">
        <CaseGrid cols={3}>
          <FadeUp>
            <CasePanel icon={Layers} title="Frontend Layer" subtitle="Next.js 15" items={['App Router', 'Server & client components', 'Framer Motion animations', 'Real-time UI updates']} />
          </FadeUp>
          <FadeUp delay={0.1}>
            <CasePanel icon={Workflow} title="AI Layer" subtitle="Claude" items={['Claude AI integration', '9 specialized agents', 'Multi-phase conversations', 'Response caching']} />
          </FadeUp>
          <FadeUp delay={0.2}>
            <CasePanel icon={Shield} title="Backend Layer" subtitle="Supabase" items={['Supabase PostgreSQL', 'Row level security', 'Edge functions', 'Real-time subscriptions']} />
          </FadeUp>
        </CaseGrid>
      </CaseSection>

      <CaseSection index="03" label="Engineering" title="Problems" accent="solved">
        <CaseRows rows={challenges} />
      </CaseSection>

      <CaseSection index="04" label="Results" title="Key" accent="achievements">
        <CaseOutcome
          summary="A production AI product with a real agent architecture — proving complex, conversational AI workflows can ship fast on a modern stack without runaway costs."
          metrics={[
            { value: '9', label: 'AI agents' },
            { value: '−60%', label: 'API cost' },
            { value: '27', label: 'Migrations' },
            { value: 'Live', label: 'In production' },
          ]}
        />
      </CaseSection>

      <CaseCTA
        title="Want AI in your product?"
        description="I integrate Claude and other models into real products — agents, chat, automation, and workflows that hold up in production."
        liveUrl="https://trytaskrite.com"
        liveLabel="View TaskRite"
      />
    </CaseStudyShell>
  )
}
