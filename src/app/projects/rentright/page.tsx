'use client'

import {
  Users, Building2, Smartphone, Globe, FileText, Zap,
  Receipt, CreditCard, MessageSquare, Link2, Bell, Home, Wrench, Lock,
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
  { value: '500+', label: 'Beta users' },
  { value: 'PWA', label: 'Installable' },
  { value: 'Nigeria', label: 'Target market' },
  { value: 'SSR', label: 'Fast loading' },
]

const features = [
  { icon: Receipt, title: 'Digital Receipts', description: 'Generate and share via WhatsApp instantly.' },
  { icon: CreditCard, title: 'Payment Tracking', description: 'Record, verify, and track all rent payments.' },
  { icon: MessageSquare, title: 'In-App Messaging', description: 'Direct landlord-tenant communication.' },
  { icon: Link2, title: 'Payment Links', description: 'Paystack integration for online collection.' },
  { icon: Bell, title: 'SMS Reminders', description: 'Automated due-date reminders via Termii.' },
  { icon: Home, title: 'Property Management', description: 'Manage properties, units, and tenants.' },
  { icon: Wrench, title: 'Maintenance Requests', description: 'Submit and track maintenance issues.' },
  { icon: Lock, title: 'Privacy Controls', description: 'Control what information is visible.' },
  { icon: Smartphone, title: 'PWA Support', description: 'Works offline for Nigerian connectivity.' },
]

const nigeria = [
  { icon: Smartphone, title: 'Mobile-First', description: 'Optimized for mobile users.' },
  { icon: Globe, title: 'Nigerian Green', description: 'Uses the #008751 brand color.' },
  { icon: FileText, title: 'Naira Support', description: 'Proper ₦ rendering everywhere.' },
  { icon: Zap, title: 'Offline-Ready', description: 'PWA for poor connectivity.' },
]

const challenges = [
  { problem: 'Slow landing page load', solution: 'Converted to server components, extracting only interactive parts as client components.' },
  { problem: 'Naira symbol rendering', solution: 'Added Noto Sans specifically for proper ₦ currency display across all devices.' },
  { problem: 'Mobile navigation space', solution: 'Implemented role-specific bottom navigation for landlords vs tenants.' },
]

export default function RentRightCaseStudy() {
  return (
    <CaseStudyShell>
      <CaseHero
        title="RentRight"
        tagline="Property rentals for Nigeria"
        description="A mobile-first property management PWA that digitizes the landlord-tenant relationship in Nigeria — never argue about rent again."
        liveUrl="https://rentrightng.vercel.app"
        tech={['Next.js 16', 'TypeScript', 'Tailwind CSS v4', 'Supabase', 'Paystack', 'Termii SMS']}
        stats={stats}
      />

      <CaseSection index="01" label="Platform" title="Two-sided" accent="experience">
        <CaseGrid cols={2}>
          <FadeUp>
            <CasePanel
              icon={Building2}
              title="Landlord"
              subtitle="Dashboard"
              items={['Revenue overview with stats', 'Properties management (CRUD)', 'Payment recording and history', 'Tenant management', 'Handle maintenance requests', 'SMS reminder settings']}
            />
          </FadeUp>
          <FadeUp delay={0.1}>
            <CasePanel
              icon={Users}
              title="Tenant"
              subtitle="Dashboard"
              items={['Rent status overview', 'Complete payment history', 'Submit maintenance requests', 'Track request status', 'Message landlord directly', 'Download receipts']}
            />
          </FadeUp>
        </CaseGrid>
      </CaseSection>

      <CaseSection index="02" label="Features" title="Key" accent="capabilities">
        <CaseGrid cols={3}>
          {features.map((f, i) => (
            <FadeUp key={f.title} delay={i * 0.04}>
              <CaseCard icon={f.icon} title={f.title} description={f.description} />
            </FadeUp>
          ))}
        </CaseGrid>
      </CaseSection>

      <CaseSection index="03" label="Localization" title="Built for" accent="Nigeria">
        <CaseGrid cols={3}>
          {nigeria.map((n, i) => (
            <FadeUp key={n.title} delay={i * 0.05}>
              <CaseCard icon={n.icon} title={n.title} description={n.description} />
            </FadeUp>
          ))}
        </CaseGrid>
      </CaseSection>

      <CaseSection index="04" label="Engineering" title="Problems" accent="solved">
        <CaseRows rows={challenges} />
      </CaseSection>

      <CaseSection index="05" label="Results" title="Key" accent="outcomes">
        <CaseOutcome
          summary="A production PWA digitizing rent for Nigerian landlords and tenants — receipts, reminders, and payments in one place, built for real-world connectivity."
          metrics={[
            { value: '500+', label: 'Beta users' },
            { value: '2', label: 'User roles' },
            { value: 'Offline', label: 'Capable' },
            { value: '₦', label: 'Naira-native' },
          ]}
        />
      </CaseSection>

      <CaseCTA
        title="Building for a real market?"
        description="I build production apps for real users and real constraints — payments, messaging, offline support, and local needs."
        liveUrl="https://rentrightng.vercel.app"
        liveLabel="View RentRight"
      />
    </CaseStudyShell>
  )
}
