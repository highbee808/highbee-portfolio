'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { CheckCircle2, ShieldCheck } from 'lucide-react'
import type { AgentTaskStatus, ApprovalState } from '@/lib/company-agent/schemas'

type CompanyAgentActionsProps = {
  id: string
  status: AgentTaskStatus
  approvalState: ApprovalState
}

export function CompanyAgentActions({ id, status, approvalState }: CompanyAgentActionsProps) {
  const router = useRouter()
  const [isSaving, setIsSaving] = useState(false)
  const [message, setMessage] = useState('')

  const save = async (updates: { status?: AgentTaskStatus; approvalState?: ApprovalState }) => {
    setIsSaving(true)
    setMessage('')

    try {
      const response = await fetch(`/api/admin/company-agent/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
      })
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Update failed')
      }

      setMessage('Saved.')
      router.refresh()
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Update failed')
    } finally {
      setIsSaving(false)
    }
  }

  const approveProposal = () =>
    save({
      status: 'approved',
      approvalState: {
        ...approvalState,
        quoteApproved: true,
        proposalApproved: true,
        notes: [
          ...approvalState.notes,
          `Proposal approved by admin on ${new Date().toISOString()}.`,
        ],
      },
    })

  const markInProgress = () => save({ status: 'in_progress' })
  const markDone = () => save({ status: 'done' })

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-white">Human Approval Gate</h2>
          <p className="mt-1 text-sm leading-6 text-white/50">
            Quotes, proposals, launch decisions, and risky customer-facing output stay blocked until approved.
          </p>
        </div>
        <span className="rounded-full border border-white/10 px-3 py-1 text-xs font-semibold text-white/60">
          {status}
        </span>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <button
          type="button"
          onClick={approveProposal}
          disabled={isSaving}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <ShieldCheck className="h-4 w-4" />
          Approve Proposal
        </button>
        <button
          type="button"
          onClick={markInProgress}
          disabled={isSaving}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-semibold text-white/75 transition hover:border-white/20 hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
        >
          Start Delivery
        </button>
        <button
          type="button"
          onClick={markDone}
          disabled={isSaving}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-semibold text-white/75 transition hover:border-white/20 hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
        >
          <CheckCircle2 className="h-4 w-4" />
          Mark Done
        </button>
      </div>

      {message && <p className="mt-3 text-sm text-white/55">{message}</p>}
    </div>
  )
}
