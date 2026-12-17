import Link from 'next/link'
import type { ReactNode } from 'react'
import { notFound, redirect } from 'next/navigation'
import { ArrowRight, CheckCircle2, ClipboardList, DollarSign, Route, ShieldAlert } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { CompanyAgentActions } from '@/components/admin/company-agent-actions'
import { isAuthenticated } from '@/lib/auth'
import { getCompanyAgentRecord } from '@/lib/company-agent/storage'

type PageProps = {
  params: Promise<{
    id: string
  }>
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(value))
}

export default async function CompanyAgentRecordPage({ params }: PageProps) {
  const authenticated = await isAuthenticated()

  if (!authenticated) {
    redirect('/admin')
  }

  const { id } = await params
  const record = await getCompanyAgentRecord(id)

  if (!record) {
    notFound()
  }

  return (
    <main className="min-h-screen bg-[#0a0a0f] px-6 py-10 text-white">
      <div className="mx-auto max-w-6xl">
        <Link href="/admin/company-agent" className="mb-6 inline-flex items-center gap-2 text-sm text-white/45 hover:text-white">
          <ArrowRight className="h-4 w-4 rotate-180" />
          Company Agent
        </Link>

        <div className="mb-8 grid gap-6 lg:grid-cols-[1fr_360px]">
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/50">
                {record.status}
              </span>
              <span className="rounded-full border border-red-400/20 bg-red-500/10 px-3 py-1 text-xs text-red-100">
                {record.agentTask.routing.nextAgent}
              </span>
            </div>
            <h1 className="text-4xl font-bold">
              {record.client.businessName || record.client.name}
            </h1>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-white/55">
              {record.agentTask.routing.reason}
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <p className="text-xs uppercase tracking-wider text-white/35">Submitted</p>
            <p className="mt-1 font-medium">{formatDate(record.submittedAt)}</p>
            <p className="mt-4 text-xs uppercase tracking-wider text-white/35">Contact</p>
            <p className="mt-1 text-sm text-white/70">{record.client.name}</p>
            <p className="text-sm text-white/45">{record.client.email || 'No email'}</p>
            <p className="text-sm text-white/45">{record.client.whatsapp || 'No WhatsApp'}</p>
          </div>
        </div>

        <div className="mb-6">
          <CompanyAgentActions
            id={record.id}
            status={record.status}
            approvalState={record.approvalState}
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Panel icon={DollarSign} title="Pricing Recommendation">
            <dl className="grid gap-3 text-sm">
              <Info label="Tier" value={record.pricing.recommendedTier} />
              <Info label="Package" value={record.pricing.recommendedPackage} />
              <Info label="Range" value={record.pricing.priceRange} />
              <Info label="Timeline" value={record.pricing.timelineRange} />
              <Info label="Deposit" value={record.pricing.depositRecommendation} />
            </dl>
            {record.pricing.customQuoteRequired && (
              <Notice title="Custom quote required" items={record.pricing.customQuoteTriggers} />
            )}
          </Panel>

          <Panel icon={Route} title="Orchestrator Routing">
            <dl className="grid gap-3 text-sm">
              <Info label="Current agent" value={record.agentTask.routing.currentAgent} />
              <Info label="Next agent" value={record.agentTask.routing.nextAgent} />
              <Info label="Next action" value={record.agentTask.routing.nextAction} />
            </dl>
            {record.agentTask.routing.missingInputs.length > 0 && (
              <Notice title="Missing inputs" items={record.agentTask.routing.missingInputs} />
            )}
          </Panel>

          <Panel icon={ClipboardList} title="V1 Scope">
            <List items={record.scope.versionOne} />
          </Panel>

          <Panel icon={ClipboardList} title="Delivery Milestones">
            <div className="space-y-4">
              {record.deliveryPlan.milestones.map((milestone) => (
                <div key={milestone.title} className="rounded-2xl border border-white/10 bg-black/20 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-semibold">{milestone.title}</h3>
                    <span className="text-xs text-white/35">{milestone.owner}</span>
                  </div>
                  <List items={milestone.tasks} compact />
                </div>
              ))}
            </div>
          </Panel>

          <Panel icon={ShieldAlert} title="QA Gate">
            {record.qaReport.highSeverityBlockers.length > 0 && (
              <Notice title="Launch blockers" items={record.qaReport.highSeverityBlockers} />
            )}
            <List items={record.qaReport.checklist} />
          </Panel>

          <Panel icon={CheckCircle2} title="Proposal Draft">
            <pre className="whitespace-pre-wrap rounded-2xl border border-white/10 bg-black/30 p-4 text-sm leading-6 text-white/70">
              {record.proposal.clientEmailTemplate}
            </pre>
          </Panel>
        </div>

        <section className="mt-6 rounded-3xl border border-white/10 bg-white/[0.03] p-5">
          <h2 className="text-xl font-semibold">Discovery Handoff Markdown</h2>
          <pre className="mt-4 max-h-[520px] overflow-auto whitespace-pre-wrap rounded-2xl border border-white/10 bg-black/30 p-4 text-sm leading-6 text-white/65">
            {record.handoffMarkdown}
          </pre>
        </section>
      </div>
    </main>
  )
}

function Panel({
  icon: Icon,
  title,
  children,
}: {
  icon: LucideIcon
  title: string
  children: ReactNode
}) {
  return (
    <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-500/15 text-red-200">
          <Icon className="h-5 w-5" />
        </div>
        <h2 className="text-xl font-semibold">{title}</h2>
      </div>
      {children}
    </section>
  )
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/20 p-3">
      <dt className="text-xs uppercase tracking-wider text-white/35">{label}</dt>
      <dd className="mt-1 text-white/75">{value || 'Not provided'}</dd>
    </div>
  )
}

function List({ items, compact = false }: { items: string[]; compact?: boolean }) {
  return (
    <ul className={`${compact ? 'mt-3' : ''} list-disc space-y-2 pl-5 text-sm leading-6 text-white/65`}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

function Notice({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="mt-4 rounded-2xl border border-amber-300/20 bg-amber-300/10 p-4">
      <p className="text-sm font-semibold text-amber-100">{title}</p>
      {items.length > 0 && (
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-amber-50/75">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </div>
  )
}
