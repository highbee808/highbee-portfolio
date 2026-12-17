import { NextRequest, NextResponse } from 'next/server'
import { isAuthenticated } from '@/lib/auth'
import { getCompanyAgentRecord, updateCompanyAgentRecord } from '@/lib/company-agent/storage'
import type { AgentTaskStatus, ApprovalState } from '@/lib/company-agent/schemas'

type RouteContext = {
  params: Promise<{
    id: string
  }>
}

const allowedStatuses = new Set<AgentTaskStatus>([
  'new',
  'routed',
  'in_progress',
  'blocked',
  'review',
  'approved',
  'done',
  'archived',
])

function isApprovalState(value: unknown): value is ApprovalState {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return false
  }

  const state = value as Partial<ApprovalState>
  return (
    typeof state.quoteApproved === 'boolean' &&
    typeof state.proposalApproved === 'boolean' &&
    typeof state.launchApproved === 'boolean' &&
    typeof state.riskyOutputApproved === 'boolean' &&
    Array.isArray(state.notes)
  )
}

export async function GET(_req: NextRequest, { params }: RouteContext) {
  const authenticated = await isAuthenticated()

  if (!authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { id } = await params
  const record = await getCompanyAgentRecord(id)

  if (!record) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 })
  }

  return NextResponse.json({ record })
}

export async function PATCH(req: NextRequest, { params }: RouteContext) {
  const authenticated = await isAuthenticated()

  if (!authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { id } = await params
  const body = await req.json()
  const updates: Parameters<typeof updateCompanyAgentRecord>[1] = {}

  if (typeof body.status === 'string') {
    if (!allowedStatuses.has(body.status as AgentTaskStatus)) {
      return NextResponse.json({ error: 'Invalid status' }, { status: 400 })
    }

    updates.status = body.status as AgentTaskStatus
  }

  if (body.approvalState !== undefined) {
    if (!isApprovalState(body.approvalState)) {
      return NextResponse.json({ error: 'Invalid approval state' }, { status: 400 })
    }

    updates.approvalState = body.approvalState
  }

  const record = await updateCompanyAgentRecord(id, updates)

  if (!record) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 })
  }

  return NextResponse.json({ record })
}
