import { NextRequest, NextResponse } from 'next/server'
import { runCompanyAgentDiscovery } from '@/lib/company-agent/agents'
import { sendDiscoveryNotification } from '@/lib/company-agent/notifications'
import { saveCompanyAgentRecord } from '@/lib/company-agent/storage'
import type { DiscoveryAnswers } from '@/lib/company-agent/schemas'

function isAnswerRecord(value: unknown): value is DiscoveryAnswers {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return false
  }

  return Object.values(value).every((answer) => typeof answer === 'string')
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const briefSlug = typeof body.briefSlug === 'string' ? body.briefSlug : ''
    const sourceUrl = typeof body.sourceUrl === 'string' ? body.sourceUrl : ''

    if (!briefSlug || !isAnswerRecord(body.answers)) {
      return NextResponse.json(
        { error: 'briefSlug and answers are required.' },
        { status: 400 }
      )
    }

    const record = runCompanyAgentDiscovery({
      briefSlug,
      answers: body.answers,
      sourceUrl,
    })

    await saveCompanyAgentRecord(record)
    await sendDiscoveryNotification(record)

    return NextResponse.json({
      success: true,
      submissionId: record.id,
      status: record.status,
      clientMessage: record.agentTask.routing.clientMessage,
      recommendedPackage: record.pricing.recommendedPackage,
      priceRange: record.pricing.priceRange,
      customQuoteRequired: record.pricing.customQuoteRequired,
      proposalDueAt: record.proposal.timeline.proposalDueAt,
      missingInputs: record.agentTask.routing.missingInputs,
      nextAction: record.agentTask.routing.nextAction,
      adminReviewRequired: true,
    })
  } catch (error) {
    console.error('Company agent discovery submit error:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to submit discovery.' },
      { status: 500 }
    )
  }
}
