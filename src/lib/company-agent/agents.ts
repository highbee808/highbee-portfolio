import { getDiscoveryBrief } from '@/lib/discovery-briefs'
import type { DiscoveryBrief } from '@/lib/discovery-briefs'
import type {
  AgentName,
  AgentTask,
  ApprovalState,
  ClientProfile,
  CompanyAgentRecord,
  CompanyAgentSubmission,
  DeliveryPlan,
  DiscoveryAnswers,
  DiscoveryHandoff,
  PriceRecommendation,
  ProjectProfile,
  ProposalDraft,
  QAReport,
  Risk,
  RoutingDecision,
  ScopeDraft,
  SocialOperationsPlan,
  WorkflowAutomationPlan,
} from './schemas'

const REQUIRED_DISCOVERY_FIELDS: Array<{ id: string; label: string }> = [
  { id: 'contact-name', label: 'Client name' },
  { id: 'contact-email', label: 'Client email' },
  { id: 'business-name-location', label: 'Business name and location' },
  { id: 'business-type', label: 'Business type' },
  { id: 'primary-workflow', label: 'Primary workflow to automate' },
  { id: 'must-haves', label: 'First automation must-haves' },
  { id: 'budget-range', label: 'Budget signal' },
  { id: 'launch-date', label: 'Proposal or launch timeline' },
  { id: 'decision-makers', label: 'Decision makers' },
]

const quoteTriggers = [
  'Custom quote needed',
  'user account',
  'staff role',
  'wallet',
  'refund',
  'commission',
  'split payment',
  'migration',
  'CRM',
  'custom app',
]

function makeId(prefix: string) {
  const random =
    typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID()
      : Math.random().toString(36).slice(2)

  return `${prefix}_${random}`
}

function addDays(date: Date, days: number) {
  const next = new Date(date)
  next.setDate(next.getDate() + days)
  return next
}

function getAnswer(answers: DiscoveryAnswers, id: string) {
  return answers[id]?.trim() || ''
}

function getFirstAnswer(answers: DiscoveryAnswers, ids: string[]) {
  return ids.map((id) => getAnswer(answers, id)).find(Boolean) || ''
}

function splitAnswer(answer: string) {
  return answer
    .split('\n')
    .map((item) => item.trim())
    .filter(Boolean)
}

function answerIncludes(answers: DiscoveryAnswers, needles: string[]) {
  const joined = Object.values(answers).join('\n').toLowerCase()
  return needles.some((needle) => joined.includes(needle.toLowerCase()))
}

function hasAiAssist(answers: DiscoveryAnswers) {
  const selectedAiSteps = splitAnswer(getAnswer(answers, 'ai-integration-fit')).filter(
    (step) => !/no ai/i.test(step)
  )

  return (
    selectedAiSteps.length > 0 ||
    answerIncludes(answers, ['OpenAI', 'draft customer replies', 'summarize enquiries', 'FAQ triage'])
  )
}

function extractBusinessName(value: string) {
  if (!value) return ''
  return value.split(/[,.|-]/)[0]?.trim() || value
}

function extractLocation(value: string) {
  if (!value) return ''
  const parts = value.split(/[,.|-]/).map((part) => part.trim()).filter(Boolean)
  return parts.slice(1).join(', ')
}

function formatList(items: string[]) {
  return items.length > 0 ? items.join(', ') : 'Not specified yet'
}

function getMissingInputs(answers: DiscoveryAnswers, brief: DiscoveryBrief) {
  const questionIds = new Set(brief.questionGroups.flatMap((group) => group.questions.map((q) => q.id)))

  return REQUIRED_DISCOVERY_FIELDS.filter((field) => {
    if (!questionIds.has(field.id)) {
      return false
    }

    return !getAnswer(answers, field.id)
  }).map((field) => field.label)
}

function buildClientProfile(answers: DiscoveryAnswers): ClientProfile {
  const businessNameLocation = getAnswer(answers, 'business-name-location')

  return {
    name: getFirstAnswer(answers, ['contact-name', 'decision-makers']) || 'Unknown client',
    email: getAnswer(answers, 'contact-email'),
    whatsapp: getAnswer(answers, 'contact-whatsapp'),
    businessName: extractBusinessName(businessNameLocation) || 'Unknown business',
    businessType: getAnswer(answers, 'business-type'),
    location: extractLocation(businessNameLocation),
    preferredContact: getAnswer(answers, 'preferred-contact-method'),
  }
}

function buildProjectProfile(answers: DiscoveryAnswers): ProjectProfile {
  const websiteNeed = getAnswer(answers, 'website-need')
  const primaryWorkflow = getAnswer(answers, 'primary-workflow')
  const packageFit = getAnswer(answers, 'package-fit')
  const socialNeed = getAnswer(answers, 'social-platforms') || getAnswer(answers, 'social-approval-flow')
  const category =
    packageFit === 'Website + Automation Bundle' || websiteNeed.includes('Website')
      ? 'website_automation_bundle'
      : 'local_business_automation'

  return {
    category,
    goal: getFirstAnswer(answers, ['must-haves', 'primary-workflow', 'service-list']),
    budgetRange: getAnswer(answers, 'budget-range'),
    deadline: getAnswer(answers, 'launch-date'),
    packageRecommendation: packageFit,
    techStack: [
      ...splitAnswer(getAnswer(answers, 'tools-used')),
      ...splitAnswer(getAnswer(answers, 'tech-constraints')),
    ],
    primaryWorkflow,
    websiteNeed,
    socialNeed,
  }
}

function buildRisks(answers: DiscoveryAnswers, missingInputs: string[]): Risk[] {
  const risks: Risk[] = []

  if (missingInputs.length > 0) {
    risks.push({
      severity: 'medium',
      description: `Discovery is missing: ${missingInputs.join(', ')}.`,
      mitigation: 'Client Intake Agent should ask for the missing decisions before final pricing.',
    })
  }

  if (answerIncludes(answers, ['payment', 'deposit', 'Paystack', 'Flutterwave', 'bank transfer'])) {
    risks.push({
      severity: 'medium',
      description: 'The workflow touches payments or payment reminders.',
      mitigation: 'Keep final pricing, refunds, delivery promises, and payment confirmation under human approval.',
    })
  }

  if (hasAiAssist(answers)) {
    risks.push({
      severity: 'medium',
      description: 'AI output may influence customer communication.',
      mitigation: 'Use AI for drafts, summaries, or classification only until Highbee approves guardrails.',
    })
  }

  if (answerIncludes(answers, ['Custom quote needed', 'CRM', 'custom app', 'user account', 'staff role'])) {
    risks.push({
      severity: 'high',
      description: 'The project may require custom operations architecture.',
      mitigation: 'Require human review and a custom quote before promising timeline or final price.',
    })
  }

  return risks
}

function buildPricing(answers: DiscoveryAnswers, risks: Risk[]): PriceRecommendation {
  const packageFit = getAnswer(answers, 'package-fit')
  const budgetRange = getAnswer(answers, 'budget-range')
  const websiteNeed = getAnswer(answers, 'website-need')
  const workflowCount = splitAnswer(getAnswer(answers, 'current-bottlenecks')).length
  const paymentInScope = answerIncludes(answers, ['payment', 'deposit', 'Paystack', 'Flutterwave'])
  const wantsRetainer = packageFit.includes('Retainer') || budgetRange.includes('per month')
  const customQuoteRequired =
    risks.some((risk) => risk.severity === 'high') ||
    quoteTriggers.some((trigger) => Object.values(answers).join('\n').includes(trigger))

  if (customQuoteRequired) {
    return {
      recommendedTier: 'Tier 7',
      recommendedPackage: 'Custom Operations System',
      priceRange: '$3,500-$10,000+',
      minPrice: 3500,
      maxPrice: 10000,
      depositRecommendation: 'Milestone-based payment schedule after technical scoping.',
      timelineRange: 'Custom after technical review',
      assumptions: [
        'The client may need deeper integrations, custom workflows, or sensitive operational rules.',
        'Highbee must review access, data, payment, and maintenance complexity before quoting.',
      ],
      exclusions: [
        'Final legal, payment, refund, or delivery policy wording without human approval.',
        'Unsupported third-party systems until access and API limits are confirmed.',
      ],
      customQuoteRequired: true,
      customQuoteTriggers: risks.filter((risk) => risk.severity === 'high').map((risk) => risk.description),
    }
  }

  if (wantsRetainer) {
    return {
      recommendedTier: 'Tier 6',
      recommendedPackage: 'Managed Local Growth',
      priceRange: '$750-$2,000/mo',
      minPrice: 750,
      maxPrice: 2000,
      depositRecommendation: 'Monthly retainer paid in advance.',
      timelineRange: 'Monthly operating cycle',
      assumptions: ['The client wants ongoing operations, updates, content, or automation monitoring.'],
      exclusions: ['Large new builds, paid ad spend, professional photography/video, and custom systems.'],
      customQuoteRequired: false,
      customQuoteTriggers: [],
    }
  }

  if (packageFit === 'Website + Automation Bundle' || websiteNeed.includes('Website')) {
    return {
      recommendedTier: 'Tier 5',
      recommendedPackage: 'Website + Automation Bundle',
      priceRange: '$1,500-$3,500',
      minPrice: 1500,
      maxPrice: 3500,
      depositRecommendation: '50% upfront, 30% milestone, 20% before launch.',
      timelineRange: '2-4 weeks depending on assets and access',
      assumptions: [
        'The website and first automation can launch as one focused V1.',
        'Payment and AI features remain scoped and human-approved.',
      ],
      exclusions: ['Full CRM replacement, complex dashboards, data migration, and ongoing management.'],
      customQuoteRequired: false,
      customQuoteTriggers: [],
    }
  }

  if (workflowCount > 1 || paymentInScope || budgetRange.includes('$800')) {
    return {
      recommendedTier: 'Tier 3',
      recommendedPackage: 'Operations Automation',
      priceRange: '$800-$2,000',
      minPrice: 800,
      maxPrice: 2000,
      depositRecommendation: '70% upfront, 30% after successful workflow test.',
      timelineRange: '5-10 days for scoped workflows',
      assumptions: ['The client needs multiple connected workflow steps or payment follow-up.'],
      exclusions: ['Custom dashboards, full CRM replacement, and unsupported integrations.'],
      customQuoteRequired: false,
      customQuoteTriggers: [],
    }
  }

  return {
    recommendedTier: 'Tier 3',
    recommendedPackage: 'Automation Starter',
    priceRange: '$300-$700',
    minPrice: 300,
    maxPrice: 700,
    depositRecommendation: '70% upfront, 30% after successful workflow test.',
    timelineRange: '2-5 days for one workflow',
    assumptions: ['The client needs one focused automation workflow first.'],
    exclusions: ['Complex dashboards, ecommerce, CRM replacement, and ongoing monitoring.'],
    customQuoteRequired: false,
    customQuoteTriggers: [],
  }
}

function buildRouting(missingInputs: string[], risks: Risk[], pricing: PriceRecommendation): RoutingDecision {
  const nextAgent: AgentName =
    missingInputs.length > 0
      ? 'client_intake'
      : pricing.customQuoteRequired
        ? 'project_scoping'
        : 'pricing_strategy'

  return {
    currentAgent: 'orchestrator',
    nextAgent,
    reason:
      missingInputs.length > 0
        ? 'Discovery is not complete enough for a final proposal.'
        : pricing.customQuoteRequired
          ? 'Custom quote triggers require scoping before final pricing.'
          : 'Discovery is complete enough for pricing and proposal drafting.',
    missingInputs,
    riskFlags: risks.map((risk) => risk.description),
    nextAction:
      missingInputs.length > 0
        ? `Ask for: ${missingInputs.join(', ')}.`
        : 'Prepare human-reviewed proposal using the generated pricing, scope, delivery, and QA outputs.',
    clientMessage:
      missingInputs.length > 0
        ? 'Thanks. A few details are still needed before Highbee can start the 48-hour proposal window.'
        : 'Thanks. Highbee has enough to review your answers and prepare a proposal within 48 hours.',
  }
}

function buildScope(answers: DiscoveryAnswers): ScopeDraft {
  const primaryWorkflow = getAnswer(answers, 'primary-workflow') || 'Lead capture'
  const tools = splitAnswer(getAnswer(answers, 'tools-used'))
  const websiteNeed = getAnswer(answers, 'website-need')
  const customerConfirmations = splitAnswer(getAnswer(answers, 'customer-confirmations'))

  const versionOne = [
    `Map and build the first ${primaryWorkflow.toLowerCase()} workflow.`,
    'Create structured intake fields for the business owner or staff.',
    'Send internal notifications to the approved owner or staff destination.',
    'Save each request to the approved tracking system.',
    ...customerConfirmations.map((confirmation) => `Send customer update: ${confirmation}.`),
  ]

  if (websiteNeed.includes('Website')) {
    versionOne.unshift('Create or update the website entry point for the automation workflow.')
  }

  return {
    versionOne,
    laterPhase: [
      'Advanced dashboard or CRM replacement.',
      'Deeper WhatsApp API automation if simple WhatsApp links are not enough.',
      'Ongoing automation monitoring and monthly optimization.',
      'Paid ads or daily social media management.',
    ],
    dependencies: [
      'Client contact and decision maker confirmed.',
      'Access to forms, website, domain, email, payment provider, and selected tools.',
      tools.length > 0 ? `Tool access confirmed for: ${formatList(tools)}.` : 'Preferred tools confirmed.',
      'Client approves payment, refund, delivery, and customer message wording.',
    ],
    acceptanceCriteria: [
      'A realistic test submission creates the expected internal record.',
      'The right person receives the internal notification.',
      'The customer receives only approved confirmation copy.',
      'Failure or missing-field states are visible and recoverable.',
      'Highbee can explain how the owner monitors and updates the workflow.',
    ],
    sowSections: [
      'Background and business goal',
      'V1 scope',
      'Workflow map',
      'Tools and account responsibilities',
      'Assumptions and exclusions',
      'Timeline and payment schedule',
      'QA and handoff',
    ],
  }
}

function buildWorkflowAutomation(answers: DiscoveryAnswers): WorkflowAutomationPlan {
  const primaryWorkflow = getAnswer(answers, 'primary-workflow') || 'Lead capture'
  const tools = splitAnswer(getAnswer(answers, 'tools-used'))
  const notifications = splitAnswer(getAnswer(answers, 'notification-destinations'))
  const aiSteps = splitAnswer(getAnswer(answers, 'ai-integration-fit')).filter(
    (step) => step !== 'No AI for version 1'
  )

  return {
    workflowMap: [
      'Client/customer starts request through approved channel.',
      'System captures structured details.',
      'System stores the request in the selected record source.',
      'System notifies the responsible owner or staff member.',
      'Human reviews exceptions, custom pricing, payment proof, or sensitive promises.',
      'System sends approved customer confirmation or follow-up.',
    ],
    triggerEvent: primaryWorkflow,
    automationSteps: [
      `Trigger: ${primaryWorkflow}.`,
      `Record request in: ${formatList(tools.filter((tool) => /sheet|supabase|drive|crm|airtable/i.test(tool)))}.`,
      `Notify: ${formatList(notifications)}.`,
      ...aiSteps.map((step) => `AI assist: ${step}.`),
      'Escalate custom quotes, refunds, discounts, and delivery promises to a human.',
    ],
    tooling: tools,
    fallbackBehavior: [
      'If a required field is missing, ask the customer for the missing detail instead of silently submitting.',
      'If an integration fails, show a clear failure state and preserve the submitted details.',
      'If AI confidence is low or context is missing, route to human review.',
    ],
    qaScenarios: [
      'Happy-path submission with all required fields.',
      'Missing required field submission.',
      'Duplicate lead/order submission.',
      'Payment/deposit proof submitted without owner approval.',
      'AI-generated reply reviewed before customer-facing use.',
    ],
  }
}

function buildSocialOperations(answers: DiscoveryAnswers): SocialOperationsPlan {
  const platforms = splitAnswer(getAnswer(answers, 'social-platforms'))
  const approvalFlow = getAnswer(answers, 'social-approval-flow')
  const needed = platforms.length > 0 || !!approvalFlow

  return {
    needed,
    contentThemes: needed
      ? [
          'Proof of work and customer outcomes',
          'How to order, book, or request a quote',
          'Frequently asked customer questions',
          'Before/after or behind-the-scenes content',
        ]
      : [],
    approvalFlow: approvalFlow || 'No social approval automation selected yet.',
    sampleCaptions: needed
      ? [
          'Need a faster way to get a quote? Send your details through our new request flow and we will confirm next steps.',
          'Here is what a completed order looks like before pickup or delivery.',
          'Common question: what details do we need before giving an accurate price?',
        ]
      : [],
    reportingNotes: needed
      ? ['Track post approvals, enquiries generated, response time, and completed customer requests.']
      : [],
  }
}

function buildDeliveryPlan(scope: ScopeDraft): DeliveryPlan {
  return {
    milestones: [
      {
        title: 'Discovery Review',
        owner: 'client_intake',
        status: 'not_started',
        tasks: ['Confirm missing decisions', 'Confirm owners and access', 'Confirm first workflow'],
      },
      {
        title: 'Proposal and Approval',
        owner: 'pricing_strategy',
        status: 'not_started',
        tasks: ['Human-review quote', 'Send proposal', 'Collect approval and deposit'],
      },
      {
        title: 'Build Workflow',
        owner: 'workflow_automation',
        status: 'not_started',
        tasks: scope.versionOne,
      },
      {
        title: 'QA and Handoff',
        owner: 'qa',
        status: 'not_started',
        tasks: ['Run QA scenarios', 'Fix blockers', 'Deliver owner handoff guide'],
      },
    ],
    clientUpdates: [
      'Discovery received and under review.',
      'Proposal ready for review.',
      'Build started after deposit and access.',
      'QA completed and ready for client review.',
    ],
    changeRequestRules: [
      'Changes outside V1 are priced separately or moved to later phase.',
      'Payment, refund, legal, and delivery wording require human approval.',
      'New third-party tools require access and cost confirmation.',
    ],
  }
}

function buildQAReport(answers: DiscoveryAnswers, scope: ScopeDraft, risks: Risk[]): QAReport {
  const hasAI = hasAiAssist(answers)
  const hasSocial = !!getAnswer(answers, 'social-platforms') || !!getAnswer(answers, 'social-approval-flow')

  return {
    launchRecommendation: risks.some((risk) => risk.severity === 'high') ? 'blocked' : 'not_ready',
    highSeverityBlockers: risks.filter((risk) => risk.severity === 'high').map((risk) => risk.description),
    checklist: [
      ...scope.acceptanceCriteria,
      'Mobile layout is usable.',
      'Links, forms, notifications, and error states work.',
      'Analytics or tracking requirements are documented.',
      'Owner handoff guide is complete.',
    ],
    aiChecks: hasAI
      ? [
          'AI outputs are drafts or summaries, not final promises.',
          'Missing context routes to human review.',
          'Cost and latency limits are documented.',
        ]
      : [],
    automationChecks: [
      'Trigger creates the right record.',
      'Internal notification reaches the right owner.',
      'Fallback path preserves customer details.',
    ],
    socialChecks: hasSocial
      ? ['Approval owner is documented.', 'Private jobs or restricted customer proof are excluded.']
      : [],
  }
}

function buildProposal(
  id: string,
  client: ClientProfile,
  pricing: PriceRecommendation,
  scope: ScopeDraft,
  routing: RoutingDecision,
  submittedAt: Date
): ProposalDraft {
  const proposalDueAt = routing.missingInputs.length === 0 ? new Date(submittedAt.getTime() + 48 * 60 * 60 * 1000) : null

  return {
    proposalId: `proposal_${id}`,
    client: {
      name: client.name,
      businessName: client.businessName,
    },
    recommendedPackage: pricing.recommendedPackage,
    price: {
      currency: 'USD',
      min: pricing.minPrice,
      max: pricing.maxPrice,
      fixed: null,
      notes: pricing.customQuoteRequired
        ? 'Custom quote required after human review.'
        : `Recommended range: ${pricing.priceRange}.`,
    },
    timeline: {
      proposalDueWithinHours: 48,
      estimatedDelivery: pricing.timelineRange,
      proposalDueAt: proposalDueAt?.toISOString() || null,
    },
    scope: {
      included: scope.versionOne,
      excluded: pricing.exclusions,
      laterPhase: scope.laterPhase,
    },
    paymentSchedule: [pricing.depositRecommendation],
    dependencies: scope.dependencies,
    acceptanceCriteria: scope.acceptanceCriteria,
    validUntil: addDays(submittedAt, 14).toISOString(),
    clientEmailTemplate: [
      `Hi ${client.name || 'there'},`,
      '',
      `Thanks for completing the discovery. Based on what you shared, the strongest fit is ${pricing.recommendedPackage} (${pricing.priceRange}).`,
      '',
      routing.missingInputs.length > 0
        ? `Before Highbee can finalize the proposal, we still need: ${routing.missingInputs.join(', ')}.`
        : 'Highbee can now review the scope and prepare a proposal within 48 hours.',
      '',
      'Next step: Highbee will review the assumptions, dependencies, and scope before sending a final quote.',
    ].join('\n'),
  }
}

function buildHandoffMarkdown(record: {
  brief: DiscoveryBrief
  answers: DiscoveryAnswers
  client: ClientProfile
  project: ProjectProfile
  pricing: PriceRecommendation
  scope: ScopeDraft
  workflow: WorkflowAutomationPlan
  routing: RoutingDecision
  risks: Risk[]
}) {
  const lines = [
    `# ${record.brief.title}`,
    '',
    `Submission for ${record.client.businessName || record.client.name || 'Highbee client'}`,
    '',
    '## Agent Summary',
    '',
    `- **Recommended package:** ${record.pricing.recommendedPackage}`,
    `- **Price range:** ${record.pricing.priceRange}`,
    `- **Timeline:** ${record.pricing.timelineRange}`,
    `- **Next agent:** ${record.routing.nextAgent}`,
    `- **Next action:** ${record.routing.nextAction}`,
    '',
    '## Business Context',
    '',
    `- **Client:** ${record.client.name || 'Not provided'}`,
    `- **Email:** ${record.client.email || 'Not provided'}`,
    `- **WhatsApp:** ${record.client.whatsapp || 'Not provided'}`,
    `- **Business:** ${record.client.businessName || 'Not provided'}`,
    `- **Business type:** ${record.client.businessType || 'Not provided'}`,
    `- **Goal:** ${record.project.goal || 'Not provided'}`,
    '',
    '## Workflow Plan',
    '',
    ...record.workflow.automationSteps.map((step) => `- ${step}`),
    '',
    '## V1 Scope',
    '',
    ...record.scope.versionOne.map((item) => `- ${item}`),
    '',
    '## Missing Decisions',
    '',
    ...(record.routing.missingInputs.length > 0
      ? record.routing.missingInputs.map((item) => `- ${item}`)
      : ['- No required proposal-start fields are missing.']),
    '',
    '## Risks',
    '',
    ...(record.risks.length > 0
      ? record.risks.map((risk) => `- **${risk.severity}:** ${risk.description} Mitigation: ${risk.mitigation}`)
      : ['- No major risks detected yet.']),
    '',
    '## Raw Answers',
    '',
  ]

  record.brief.questionGroups.forEach((group) => {
    lines.push(`### ${group.title}`)
    lines.push('')
    group.questions.forEach((question) => {
      lines.push(`**${question.label}**`)
      lines.push('')
      lines.push(getAnswer(record.answers, question.id) || '[Not answered yet]')
      lines.push('')
    })
  })

  return lines.join('\n')
}

function buildHandoff(
  brief: DiscoveryBrief,
  answers: DiscoveryAnswers,
  client: ClientProfile,
  project: ProjectProfile,
  pricing: PriceRecommendation,
  risks: Risk[],
  routing: RoutingDecision
): DiscoveryHandoff {
  return {
    handoffVersion: '1.0',
    businessContext: {
      businessName: client.businessName,
      businessType: client.businessType,
      location: client.location,
      serviceArea: client.location,
      currentState: getAnswer(answers, 'current-sales-flow'),
      desiredOutcome: project.goal,
    },
    clientAnswers: brief.questionGroups.map((group) => ({
      groupId: group.id,
      groupTitle: group.title,
      questions: group.questions.map((question) => ({
        id: question.id,
        label: question.label,
        answer: getAnswer(answers, question.id),
      })),
    })),
    agentAssessment: {
      summary: `${client.businessName || 'The business'} is a ${client.businessType || 'local business'} exploring ${project.primaryWorkflow || 'operations automation'}.`,
      missingDecisions: routing.missingInputs,
      recommendedPackage: pricing.recommendedPackage,
      priceRange: pricing.priceRange,
      timelineRange: pricing.timelineRange,
      risks,
      customQuoteRequired: pricing.customQuoteRequired,
    },
    nextActions: [
      routing.nextAction,
      'Human review required before final quote, proposal, launch, or risky AI/customer-facing output.',
    ],
  }
}

function buildAgentTask(
  id: string,
  now: string,
  client: ClientProfile,
  project: ProjectProfile,
  routing: RoutingDecision,
  handoffMarkdown: string,
  scope: ScopeDraft,
  qaReport: QAReport,
  risks: Risk[]
): AgentTask {
  return {
    id: `task_${id}`,
    type: routing.missingInputs.length > 0 ? 'discovery' : 'proposal',
    status: routing.missingInputs.length > 0 ? 'blocked' : 'review',
    priority: project.deadline === '48-hour proposal' ? 'urgent' : 'normal',
    createdAt: now,
    updatedAt: now,
    client,
    project,
    routing,
    inputs: [
      {
        source: 'discovery_page',
        content: handoffMarkdown,
        createdAt: now,
      },
    ],
    outputs: [
      {
        kind: 'scope',
        content: scope.versionOne.join('\n'),
        createdAt: now,
      },
      {
        kind: 'qa_report',
        content: qaReport.checklist.join('\n'),
        createdAt: now,
      },
    ],
    risks,
    acceptanceCriteria: scope.acceptanceCriteria,
  }
}

export function runCompanyAgentDiscovery(submission: CompanyAgentSubmission): CompanyAgentRecord {
  const brief = getDiscoveryBrief(submission.briefSlug)

  if (!brief) {
    throw new Error(`Unknown discovery brief: ${submission.briefSlug}`)
  }

  const id = makeId('discovery')
  const submittedAt = new Date()
  const now = submittedAt.toISOString()
  const client = buildClientProfile(submission.answers)
  const project = buildProjectProfile(submission.answers)
  const missingInputs = getMissingInputs(submission.answers, brief)
  const risks = buildRisks(submission.answers, missingInputs)
  const pricing = buildPricing(submission.answers, risks)
  const routing = buildRouting(missingInputs, risks, pricing)
  const scope = buildScope(submission.answers)
  const workflowAutomation = buildWorkflowAutomation(submission.answers)
  const socialOperations = buildSocialOperations(submission.answers)
  const deliveryPlan = buildDeliveryPlan(scope)
  const qaReport = buildQAReport(submission.answers, scope, risks)
  const proposal = buildProposal(id, client, pricing, scope, routing, submittedAt)
  const handoff = buildHandoff(brief, submission.answers, client, project, pricing, risks, routing)
  const handoffMarkdown = buildHandoffMarkdown({
    brief,
    answers: submission.answers,
    client,
    project,
    pricing,
    scope,
    workflow: workflowAutomation,
    routing,
    risks,
  })
  const agentTask = buildAgentTask(
    id,
    now,
    client,
    project,
    routing,
    handoffMarkdown,
    scope,
    qaReport,
    risks
  )
  const approvalState: ApprovalState = {
    quoteApproved: false,
    proposalApproved: false,
    launchApproved: false,
    riskyOutputApproved: false,
    notes: ['Created from discovery submission. Human review required before external proposal.'],
  }

  return {
    id,
    briefSlug: submission.briefSlug,
    status: agentTask.status,
    sourceUrl: submission.sourceUrl || '',
    submittedAt: now,
    updatedAt: now,
    client,
    project,
    answers: submission.answers,
    handoffMarkdown,
    handoff,
    agentTask,
    pricing,
    scope,
    workflowAutomation,
    socialOperations,
    proposal,
    deliveryPlan,
    qaReport,
    approvalState,
  }
}
