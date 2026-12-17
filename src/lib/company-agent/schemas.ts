export type AgentName =
  | 'orchestrator'
  | 'client_intake'
  | 'pricing_strategy'
  | 'project_scoping'
  | 'workflow_automation'
  | 'delivery_coordination'
  | 'qa'
  | 'social_operations'
  | 'finance_admin'

export type AgentTaskStatus =
  | 'new'
  | 'routed'
  | 'in_progress'
  | 'blocked'
  | 'review'
  | 'approved'
  | 'done'
  | 'archived'

export type AgentTaskType =
  | 'lead'
  | 'discovery'
  | 'pricing'
  | 'scope'
  | 'proposal'
  | 'delivery'
  | 'qa'
  | 'social_ops'
  | 'workflow_automation'
  | 'change_request'
  | 'handoff'

export type Priority = 'low' | 'normal' | 'urgent'
export type RiskSeverity = 'low' | 'medium' | 'high'

export type DiscoveryAnswers = Record<string, string>

export type ClientProfile = {
  name: string
  email: string
  whatsapp: string
  businessName: string
  businessType: string
  location: string
  preferredContact: string
}

export type ProjectProfile = {
  category: string
  goal: string
  budgetRange: string
  deadline: string
  packageRecommendation: string
  techStack: string[]
  primaryWorkflow: string
  websiteNeed: string
  socialNeed: string
}

export type Risk = {
  severity: RiskSeverity
  description: string
  mitigation: string
}

export type RoutingDecision = {
  currentAgent: AgentName
  nextAgent: AgentName
  reason: string
  missingInputs: string[]
  riskFlags: string[]
  nextAction: string
  clientMessage: string
}

export type PriceRecommendation = {
  recommendedTier: string
  recommendedPackage: string
  priceRange: string
  minPrice: number
  maxPrice: number
  depositRecommendation: string
  timelineRange: string
  assumptions: string[]
  exclusions: string[]
  customQuoteRequired: boolean
  customQuoteTriggers: string[]
}

export type ScopeDraft = {
  versionOne: string[]
  laterPhase: string[]
  dependencies: string[]
  acceptanceCriteria: string[]
  sowSections: string[]
}

export type WorkflowAutomationPlan = {
  workflowMap: string[]
  triggerEvent: string
  automationSteps: string[]
  tooling: string[]
  fallbackBehavior: string[]
  qaScenarios: string[]
}

export type DeliveryPlan = {
  milestones: Array<{
    title: string
    owner: AgentName | 'human'
    status: 'not_started' | 'in_progress' | 'blocked' | 'done'
    tasks: string[]
  }>
  clientUpdates: string[]
  changeRequestRules: string[]
}

export type QAReport = {
  launchRecommendation: 'ready_after_review' | 'not_ready' | 'blocked'
  highSeverityBlockers: string[]
  checklist: string[]
  aiChecks: string[]
  automationChecks: string[]
  socialChecks: string[]
}

export type SocialOperationsPlan = {
  needed: boolean
  contentThemes: string[]
  approvalFlow: string
  sampleCaptions: string[]
  reportingNotes: string[]
}

export type ProposalDraft = {
  proposalId: string
  client: {
    name: string
    businessName: string
  }
  recommendedPackage: string
  price: {
    currency: 'USD'
    min: number
    max: number
    fixed: number | null
    notes: string
  }
  timeline: {
    proposalDueWithinHours: number
    estimatedDelivery: string
    proposalDueAt: string | null
  }
  scope: {
    included: string[]
    excluded: string[]
    laterPhase: string[]
  }
  paymentSchedule: string[]
  dependencies: string[]
  acceptanceCriteria: string[]
  validUntil: string
  clientEmailTemplate: string
}

export type ApprovalState = {
  quoteApproved: boolean
  proposalApproved: boolean
  launchApproved: boolean
  riskyOutputApproved: boolean
  notes: string[]
}

export type DiscoveryHandoff = {
  handoffVersion: '1.0'
  businessContext: {
    businessName: string
    businessType: string
    location: string
    serviceArea: string
    currentState: string
    desiredOutcome: string
  }
  clientAnswers: Array<{
    groupId: string
    groupTitle: string
    questions: Array<{
      id: string
      label: string
      answer: string
    }>
  }>
  agentAssessment: {
    summary: string
    missingDecisions: string[]
    recommendedPackage: string
    priceRange: string
    timelineRange: string
    risks: Risk[]
    customQuoteRequired: boolean
  }
  nextActions: string[]
}

export type AgentTask = {
  id: string
  type: AgentTaskType
  status: AgentTaskStatus
  priority: Priority
  createdAt: string
  updatedAt: string
  client: ClientProfile
  project: ProjectProfile
  routing: RoutingDecision
  inputs: Array<{
    source: 'chat' | 'form' | 'email' | 'call_notes' | 'discovery_page' | 'manual'
    content: string
    createdAt: string
  }>
  outputs: Array<{
    kind: 'summary' | 'proposal' | 'scope' | 'task_list' | 'qa_report' | 'client_update' | 'handoff'
    content: string
    createdAt: string
  }>
  risks: Risk[]
  acceptanceCriteria: string[]
}

export type CompanyAgentRecord = {
  id: string
  briefSlug: string
  status: AgentTaskStatus
  sourceUrl: string
  submittedAt: string
  updatedAt: string
  client: ClientProfile
  project: ProjectProfile
  answers: DiscoveryAnswers
  handoffMarkdown: string
  handoff: DiscoveryHandoff
  agentTask: AgentTask
  pricing: PriceRecommendation
  scope: ScopeDraft
  workflowAutomation: WorkflowAutomationPlan
  socialOperations: SocialOperationsPlan
  proposal: ProposalDraft
  deliveryPlan: DeliveryPlan
  qaReport: QAReport
  approvalState: ApprovalState
}

export type CompanyAgentSubmission = {
  briefSlug: string
  answers: DiscoveryAnswers
  sourceUrl?: string
}
