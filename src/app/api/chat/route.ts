import { HIGHBEE_SYSTEM_PROMPT } from '@/lib/chat-context'

const API_URL = 'https://api.openai.com/v1/responses'
const MODEL = 'gpt-6-luna'
const MAX_TURNS = 12
const MAX_CHARS = 2000
const TIMEOUT_MS = 25_000

const FALLBACK =
  "Sorry, I can't answer right now. You can send a brief from the Start a project form, or email hello@highbee.dev."

type Turn = { role: 'user' | 'assistant'; content: string }

/** The parts of an OpenAI response this route reads. */
type ModelResponse = {
  status?: string
  output?: { type: string; content?: { type: string; text?: string }[] }[]
}

/** Keeps only well-formed turns, trimmed, and makes the history start and end with the visitor. */
function toMessages(input: unknown): Turn[] {
  if (!Array.isArray(input)) return []

  const turns: Turn[] = input
    .filter(
      (m): m is Turn =>
        !!m &&
        typeof m === 'object' &&
        (m.role === 'user' || m.role === 'assistant') &&
        typeof m.content === 'string' &&
        m.content.trim().length > 0
    )
    .slice(-MAX_TURNS)
    .map((m) => ({ role: m.role, content: m.content.trim().slice(0, MAX_CHARS) }))

  // The window opens with a greeting from the assistant; the model should see the visitor first.
  while (turns.length > 0 && turns[0].role !== 'user') turns.shift()
  return turns.at(-1)?.role === 'user' ? turns : []
}

/** The reply text, or an empty string when the model refused or was cut off. */
function toText(response: ModelResponse): string {
  if (response.status !== 'completed') return ''
  return (response.output ?? [])
    .flatMap((item) => (item.type === 'message' ? (item.content ?? []) : []))
    .flatMap((part) => (part.type === 'output_text' && part.text ? [part.text] : []))
    .join('')
    .trim()
}

export async function POST(req: Request) {
  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) {
    return Response.json({ message: FALLBACK })
  }

  let messages: Turn[]
  try {
    const body = await req.json()
    messages = toMessages(body?.messages)
  } catch {
    messages = []
  }

  if (messages.length === 0) {
    return Response.json({ message: 'Ask me anything about working with Highbee.' }, { status: 400 })
  }

  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: MODEL,
        instructions: HIGHBEE_SYSTEM_PROMPT,
        input: messages,
        reasoning: { effort: 'low' },
        // Room for the model's own reasoning as well as a short reply.
        max_output_tokens: 1024,
        // Visitors share names and emails here, so OpenAI shouldn't keep the conversation.
        store: false,
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })

    if (!res.ok) {
      const detail = (await res.json().catch(() => null)) as { error?: { code?: string } } | null
      console.error(`[chat] OpenAI error ${res.status}:`, detail?.error?.code ?? 'unknown')
      return Response.json({ message: FALLBACK }, { status: 502 })
    }

    return Response.json({ message: toText((await res.json()) as ModelResponse) || FALLBACK })
  } catch (error) {
    console.error('[chat] Request failed:', error)
    return Response.json({ message: FALLBACK }, { status: 502 })
  }
}
