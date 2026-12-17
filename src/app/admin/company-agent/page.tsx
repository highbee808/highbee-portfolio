import Link from 'next/link'
import { redirect } from 'next/navigation'
import { ArrowRight, Bot, CheckCircle2, Clock, FileText, ShieldAlert } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { isAuthenticated } from '@/lib/auth'
import { getCompanyAgentRecords } from '@/lib/company-agent/storage'

function formatDate(value: string) {
  return new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(value))
}

export default async function CompanyAgentAdminPage() {
  const authenticated = await isAuthenticated()

  if (!authenticated) {
    redirect('/admin')
  }

  const records = await getCompanyAgentRecords()
  const reviewCount = records.filter((record) => record.status === 'review').length
  const blockedCount = records.filter((record) => record.status === 'blocked').length
  const approvedCount = records.filter((record) => record.approvalState.proposalApproved).length

  return (
    <main className="min-h-screen bg-[#0a0a0f] px-6 py-10 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Link href="/admin/dashboard" className="mb-5 inline-flex items-center gap-2 text-sm text-white/45 hover:text-white">
              <ArrowRight className="h-4 w-4 rotate-180" />
              Admin dashboard
            </Link>
            <h1 className="text-4xl font-bold">Company Agent</h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-white/55">
              Review submitted discovery handoffs, generated pricing, scope, delivery, and QA outputs.
            </p>
          </div>
          <Link
            href="/discovery/local-business-automation"
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-red-600 px-4 py-3 text-sm font-semibold text-white hover:bg-red-700"
          >
            Open discovery form
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mb-8 grid gap-4 md:grid-cols-4">
          <Stat icon={Bot} label="Submissions" value={records.length.toString()} />
          <Stat icon={Clock} label="Needs Review" value={reviewCount.toString()} />
          <Stat icon={ShieldAlert} label="Blocked" value={blockedCount.toString()} />
          <Stat icon={CheckCircle2} label="Approved" value={approvedCount.toString()} />
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.03]">
          <div className="border-b border-white/10 p-5">
            <h2 className="text-xl font-semibold">Discovery Submissions</h2>
          </div>

          {records.length === 0 ? (
            <div className="p-10 text-center">
              <FileText className="mx-auto h-12 w-12 text-white/20" />
              <p className="mt-4 text-white/50">No company-agent discoveries yet.</p>
            </div>
          ) : (
            <div className="divide-y divide-white/10">
              {records.map((record) => (
                <Link
                  key={record.id}
                  href={`/admin/company-agent/${record.id}`}
                  className="block p-5 transition hover:bg-white/[0.03]"
                >
                  <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-lg font-semibold text-white">
                          {record.client.businessName || record.client.name}
                        </h3>
                        <span className="rounded-full border border-white/10 px-2 py-1 text-xs text-white/50">
                          {record.status}
                        </span>
                        {record.pricing.customQuoteRequired && (
                          <span className="rounded-full border border-amber-300/25 bg-amber-300/10 px-2 py-1 text-xs text-amber-100">
                            custom quote
                          </span>
                        )}
                      </div>
                      <p className="mt-2 text-sm text-white/50">
                        {record.pricing.recommendedPackage} - {record.pricing.priceRange}
                      </p>
                      <p className="mt-1 text-xs text-white/35">
                        {record.client.email || 'No email'} - {formatDate(record.submittedAt)}
                      </p>
                    </div>
                    <div className="text-sm text-red-300">
                      Review <ArrowRight className="ml-1 inline h-4 w-4" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  )
}

function Stat({
  icon: Icon,
  label,
  value,
}: {
  icon: LucideIcon
  label: string
  value: string
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
      <div className="mb-4 flex items-center justify-between">
        <Icon className="h-5 w-5 text-red-400" />
        <span className="text-3xl font-bold">{value}</span>
      </div>
      <p className="text-sm text-white/45">{label}</p>
    </div>
  )
}
