'use client'

import { useRef, useState, type FormEvent } from 'react'
import { Button, Card, Dot, Field } from './primitives'
import { ChoiceGroup } from './interactive'

const STAGES = ['Starting something new', 'Growing an existing business']
const NEEDS = ['Website', 'Web app', 'Mobile app', 'Not sure yet']

type Sent = { name: string; email: string; height: number }

/** The project brief. Posts to /api/contact, which emails the studio. */
export function StartProjectForm({ email }: { email: string }) {
  const [stage, setStage] = useState<string[]>([STAGES[0]])
  const [needs, setNeeds] = useState<string[]>([])
  const [sending, setSending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [sent, setSent] = useState<Sent | null>(null)
  const formRef = useRef<HTMLFormElement>(null)

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const payload = {
      name: String(form.get('name') ?? '').trim(),
      email: String(form.get('email') ?? '').trim(),
      stage: stage[0],
      needs,
      message: String(form.get('message') ?? '').trim(),
      website: String(form.get('website') ?? ''),
    }
    setSending(true)
    setError(null)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const data = (await res.json().catch(() => ({}))) as { error?: string }
      if (!res.ok) throw new Error(data.error || 'Something went wrong.')
      // Keep the card's height so the page doesn't jump when the form is swapped out
      setSent({ name: payload.name, email: payload.email, height: formRef.current?.offsetHeight ?? 0 })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.')
    } finally {
      setSending(false)
    }
  }

  if (sent) {
    return (
      <Card className="p-7 md:p-10">
        <div role="status" className="flex flex-col justify-between gap-10" style={{ minHeight: sent.height }}>
          <div>
            <Dot pulse />
            <p className="hb-h1 mt-8">
              Brief received<span className="text-hb-signal">.</span>
            </p>
            <p className="hb-body mt-4 max-w-[40ch]">
              Thanks, {sent.name.split(' ')[0]}. We&apos;ll read it properly and reply to{' '}
              <span className="font-medium text-hb-ink">{sent.email}</span>.
            </p>
          </div>
          <div>
            <button
              type="button"
              onClick={() => setSent(null)}
              className="text-[14px] font-medium text-hb-ink-2 underline decoration-hb-line-strong underline-offset-4 transition-colors hover:text-hb-ink"
            >
              Send another brief
            </button>
          </div>
        </div>
      </Card>
    )
  }

  return (
    <Card className="p-7 md:p-10">
      <form ref={formRef} onSubmit={onSubmit} className="flex flex-col gap-7">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="start-name" name="name" label="Your name" autoComplete="name" required maxLength={120} />
          <Field
            id="start-email"
            name="email"
            type="email"
            label="Email"
            autoComplete="email"
            required
            maxLength={200}
          />
        </div>
        <ChoiceGroup label="Where are you?" options={STAGES} value={stage} onChange={setStage} single />
        <ChoiceGroup label="What do you need?" options={NEEDS} value={needs} onChange={setNeeds} />
        <Field
          id="start-message"
          name="message"
          label="Tell us about the business"
          multiline
          required
          maxLength={4000}
          hint="Two or three sentences is plenty."
          placeholder="We help landlords in Lagos…"
        />

        {/* Spam trap: people never see or fill this field */}
        <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor="start-website">Website</label>
          <input id="start-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        {error && (
          <p role="alert" className="flex items-start gap-2 text-[14px] text-hb-ink">
            <Dot className="mt-1.5 !size-1.5 shrink-0" />
            <span>
              {error} Try again, or email{' '}
              <a href={`mailto:${email}`} className="font-medium underline underline-offset-4">
                {email}
              </a>
              .
            </span>
          </p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-hb-line pt-7">
          <p className="hb-small max-w-[30ch]">Every brief is read by Ibrahim, who leads the studio.</p>
          <Button type="submit" size="lg" disabled={sending}>
            {sending ? 'Sending…' : 'Send brief'}
          </Button>
        </div>
      </form>
    </Card>
  )
}
