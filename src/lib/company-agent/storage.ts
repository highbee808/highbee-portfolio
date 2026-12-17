import fs from 'fs/promises'
import path from 'path'
import { getSupabase, isSupabaseConfigured } from '@/lib/supabase'
import type { AgentTaskStatus, ApprovalState, CompanyAgentRecord } from './schemas'

const DATA_FILE = path.join(process.cwd(), 'data', 'company-agent-discoveries.json')
const TABLE_NAME = 'company_agent_discoveries'

type CompanyAgentRecordDB = {
  id: string
  brief_slug: string
  status: AgentTaskStatus
  source_url: string
  client: CompanyAgentRecord['client']
  project: CompanyAgentRecord['project']
  answers: CompanyAgentRecord['answers']
  handoff_markdown: string
  handoff: CompanyAgentRecord['handoff']
  agent_task: CompanyAgentRecord['agentTask']
  pricing: CompanyAgentRecord['pricing']
  scope: CompanyAgentRecord['scope']
  workflow_automation: CompanyAgentRecord['workflowAutomation']
  social_operations: CompanyAgentRecord['socialOperations']
  proposal: CompanyAgentRecord['proposal']
  delivery_plan: CompanyAgentRecord['deliveryPlan']
  qa_report: CompanyAgentRecord['qaReport']
  approval_state: ApprovalState
  created_at: string
  updated_at: string
}

function shouldUseLocalFallback(error: unknown) {
  const supabaseError = error as { code?: string; message?: string }

  return (
    supabaseError.code === 'PGRST205' ||
    supabaseError.message?.includes('company_agent_discoveries') ||
    supabaseError.message?.includes('schema cache')
  )
}

function fromDb(row: CompanyAgentRecordDB): CompanyAgentRecord {
  return {
    id: row.id,
    briefSlug: row.brief_slug,
    status: row.status,
    sourceUrl: row.source_url || '',
    submittedAt: row.created_at,
    updatedAt: row.updated_at,
    client: row.client,
    project: row.project,
    answers: row.answers,
    handoffMarkdown: row.handoff_markdown,
    handoff: row.handoff,
    agentTask: row.agent_task,
    pricing: row.pricing,
    scope: row.scope,
    workflowAutomation: row.workflow_automation,
    socialOperations: row.social_operations,
    proposal: row.proposal,
    deliveryPlan: row.delivery_plan,
    qaReport: row.qa_report,
    approvalState: row.approval_state,
  }
}

function toDb(record: CompanyAgentRecord): CompanyAgentRecordDB {
  return {
    id: record.id,
    brief_slug: record.briefSlug,
    status: record.status,
    source_url: record.sourceUrl,
    client: record.client,
    project: record.project,
    answers: record.answers,
    handoff_markdown: record.handoffMarkdown,
    handoff: record.handoff,
    agent_task: record.agentTask,
    pricing: record.pricing,
    scope: record.scope,
    workflow_automation: record.workflowAutomation,
    social_operations: record.socialOperations,
    proposal: record.proposal,
    delivery_plan: record.deliveryPlan,
    qa_report: record.qaReport,
    approval_state: record.approvalState,
    created_at: record.submittedAt,
    updated_at: record.updatedAt,
  }
}

async function ensureDataFile() {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true })

  try {
    await fs.access(DATA_FILE)
  } catch {
    await fs.writeFile(DATA_FILE, '[]\n', 'utf-8')
  }
}

async function readLocalRecords(): Promise<CompanyAgentRecord[]> {
  await ensureDataFile()
  const file = await fs.readFile(DATA_FILE, 'utf-8')

  try {
    const records = JSON.parse(file)
    return Array.isArray(records) ? records : []
  } catch {
    return []
  }
}

async function writeLocalRecords(records: CompanyAgentRecord[]) {
  await ensureDataFile()
  await fs.writeFile(DATA_FILE, `${JSON.stringify(records, null, 2)}\n`, 'utf-8')
}

export async function saveCompanyAgentRecord(record: CompanyAgentRecord) {
  if (isSupabaseConfigured()) {
    const { error } = await getSupabase()
      .from(TABLE_NAME)
      .upsert(toDb(record), { onConflict: 'id' })

    if (error) {
      if (shouldUseLocalFallback(error)) {
        console.warn('Company agent Supabase table unavailable; saving to local JSON fallback.')
      } else {
        console.error('Company agent Supabase save failed:', error)
        throw new Error('Failed to save company agent record')
      }
    } else {
      return record
    }
  }

  const records = await readLocalRecords()
  const nextRecords = [record, ...records.filter((existing) => existing.id !== record.id)]
  await writeLocalRecords(nextRecords)
  return record
}

export async function getCompanyAgentRecords() {
  if (isSupabaseConfigured()) {
    const { data, error } = await getSupabase()
      .from(TABLE_NAME)
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      if (shouldUseLocalFallback(error)) {
        console.warn('Company agent Supabase table unavailable; reading local JSON fallback.')
      } else {
        console.error('Company agent Supabase fetch failed:', error)
        return []
      }
    } else {
      return (data || []).map((row) => fromDb(row as CompanyAgentRecordDB))
    }
  }

  return readLocalRecords()
}

export async function getCompanyAgentRecord(id: string) {
  if (isSupabaseConfigured()) {
    const { data, error } = await getSupabase()
      .from(TABLE_NAME)
      .select('*')
      .eq('id', id)
      .single()

    if (error) {
      if (shouldUseLocalFallback(error)) {
        console.warn('Company agent Supabase table unavailable; reading local JSON fallback.')
      } else {
        console.error('Company agent Supabase record fetch failed:', error)
        return null
      }
    } else {
      return data ? fromDb(data as CompanyAgentRecordDB) : null
    }
  }

  const records = await readLocalRecords()
  return records.find((record) => record.id === id) || null
}

export async function updateCompanyAgentRecord(
  id: string,
  updates: Partial<Pick<CompanyAgentRecord, 'status' | 'approvalState'>>
) {
  const existing = await getCompanyAgentRecord(id)

  if (!existing) {
    return null
  }

  const updated: CompanyAgentRecord = {
    ...existing,
    ...updates,
    agentTask: {
      ...existing.agentTask,
      status: updates.status || existing.agentTask.status,
      updatedAt: new Date().toISOString(),
    },
    updatedAt: new Date().toISOString(),
  }

  await saveCompanyAgentRecord(updated)
  return updated
}
