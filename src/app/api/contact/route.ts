import { Resend } from 'resend'

/*
 * Project briefs from the homepage "Start a project" form.
 * Required: name, email, message. Optional: stage, needs.
 * The older portfolio form's projectType and budget are still accepted.
 */

type Brief = {
  name?: unknown
  email?: unknown
  message?: unknown
  stage?: unknown
  needs?: unknown
  projectType?: unknown
  budget?: unknown
  website?: unknown
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function text(value: unknown, max: number) {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

function escape(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Brief

    // Spam trap: the hidden "website" field is only ever filled by bots.
    if (text(body.website, 200)) {
      return Response.json({ success: true })
    }

    const name = text(body.name, 120)
    const email = text(body.email, 200)
    const message = text(body.message, 4000)
    const stage = text(body.stage, 80)
    const needs = Array.isArray(body.needs)
      ? body.needs.filter((n): n is string => typeof n === 'string').map((n) => n.slice(0, 40)).slice(0, 8)
      : []
    const projectType = text(body.projectType, 80)
    const budget = text(body.budget, 80)

    if (!name || !email || !message) {
      return Response.json({ error: 'Please add your name, email and a few words about the business.' }, { status: 400 })
    }
    if (!EMAIL_RE.test(email)) {
      return Response.json({ error: 'That email address doesn’t look right.' }, { status: 400 })
    }

    const rows: [string, string][] = [
      ['Name', name],
      ['Email', email],
      ['Where they are', stage],
      ['What they need', needs.join(', ') || projectType],
      ['Budget', budget],
    ]

    // If Resend is not configured, just log and return success
    if (!process.env.RESEND_API_KEY) {
      console.log('Project brief (Resend not configured):', Object.fromEntries(rows), message)
      return Response.json({ success: true })
    }

    const resend = new Resend(process.env.RESEND_API_KEY)
    await resend.emails.send({
      from: 'Highbee <hello@highbee.dev>',
      to: process.env.CONTACT_EMAIL || 'hello@highbee.dev',
      replyTo: email,
      subject: `New brief from ${name}${stage ? ` · ${stage}` : ''}`,
      html: `<!DOCTYPE html>
<html>
  <body style="margin:0;padding:24px;background:#f6f6f3;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;color:#0a0a0a;line-height:1.55">
    <div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid rgba(10,10,10,0.09);border-radius:16px;padding:28px">
      <p style="margin:0 0 20px;font-size:13px;letter-spacing:0.06em;text-transform:uppercase;color:#5c5c57">
        <span style="color:#e0301e">&#9679;</span> New project brief
      </p>
      <table style="width:100%;border-collapse:collapse;font-size:15px">
        ${rows
          .filter(([, value]) => value)
          .map(
            ([label, value]) =>
              `<tr><td style="padding:8px 0;border-top:1px solid rgba(10,10,10,0.09);color:#5c5c57;width:38%">${label}</td><td style="padding:8px 0;border-top:1px solid rgba(10,10,10,0.09)">${escape(value)}</td></tr>`,
          )
          .join('')}
      </table>
      <p style="margin:24px 0 8px;font-size:13px;color:#5c5c57">About the business</p>
      <p style="margin:0;font-size:15px;white-space:pre-wrap">${escape(message)}</p>
    </div>
  </body>
</html>`,
    })

    return Response.json({ success: true })
  } catch (error) {
    console.error('Contact API error:', error)
    return Response.json({ error: 'That didn’t send.' }, { status: 500 })
  }
}
