import { Resend } from 'resend'
import type { CompanyAgentRecord } from './schemas'

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

export async function sendDiscoveryNotification(record: CompanyAgentRecord) {
  if (!process.env.RESEND_API_KEY) {
    console.log('Company agent discovery submitted (Resend not configured):', {
      id: record.id,
      client: record.client,
      recommendedPackage: record.pricing.recommendedPackage,
      nextAgent: record.agentTask.routing.nextAgent,
    })
    return
  }

  const resend = new Resend(process.env.RESEND_API_KEY)
  const adminUrl = `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/admin/company-agent/${record.id}`
  const subject = `New discovery: ${record.client.businessName || record.client.name} - ${record.pricing.recommendedPackage}`

  await resend.emails.send({
    from: 'Highbee Company Agent <hello@highbee.dev>',
    to: process.env.CONTACT_EMAIL || 'hello@highbee.dev',
    replyTo: record.client.email || undefined,
    subject,
    html: `
      <div style="font-family: Inter, Arial, sans-serif; line-height: 1.6; color: #171717; max-width: 720px; margin: 0 auto;">
        <h1 style="font-size: 24px;">New company-agent discovery</h1>
        <p><strong>Business:</strong> ${escapeHtml(record.client.businessName || 'Not provided')}</p>
        <p><strong>Client:</strong> ${escapeHtml(record.client.name || 'Not provided')}</p>
        <p><strong>Email:</strong> ${escapeHtml(record.client.email || 'Not provided')}</p>
        <p><strong>Recommended package:</strong> ${escapeHtml(record.pricing.recommendedPackage)}</p>
        <p><strong>Price range:</strong> ${escapeHtml(record.pricing.priceRange)}</p>
        <p><strong>Next agent:</strong> ${escapeHtml(record.agentTask.routing.nextAgent)}</p>
        <p><strong>Next action:</strong> ${escapeHtml(record.agentTask.routing.nextAction)}</p>
        <p><a href="${adminUrl}">Open admin review</a></p>
      </div>
    `,
  })
}
