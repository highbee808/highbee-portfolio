import Anthropic from '@anthropic-ai/sdk'
import { HIGHBEE_SYSTEM_PROMPT } from '@/lib/chat-context'

const MODEL = 'claude-haiku-5-5'
const MAX_TURNS = 12
const MAX_CHARS = 2000

const FALLBACK =
  "Sorry, I can't answer right now. You can send a brief from the Start a project form, or email hello@highbee.dev."

/** Keeps only well-formed turns, trimmed, and makes the history start and end with the visitor. */
function toMessages(input: unknown): Anthropic.MessageParam[] {
  if (!Array.isArray(input)) return []

  const turns: Anthropic.MessageParam[] = input
    .filter(
      (m): m is { role: 'user' | 'assistant'; content: string } =>
        !!m &&
        typeof m === 'object' &&
        (m.role === 'user' || m.role === 'assistant') &&
        typeof m.content === 'string' &&
        m.content.trim().length > 0
    )
    .slice(-MAX_TURNS)
    .map((m) => ({ role: m.role, content: m.content.trim().slice(0, MAX_CHARS) }))

  // The window opens with a greeting from the assistant; the API wants the visitor first.
  while (turns.length > 0 && turns[0].role !== 'user') turns.shift()
  return turns.at(-1)?.role === 'user' ? turns : []
}

export async function POST(req: Request) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return Response.json({ message: FALLBACK })
  }

  let messages: Anthropic.MessageParam[]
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
    const client = new Anthropic()
    const response = await client.messages.create({
      model: MODEL,
      // Room for the model's own thinking as well as a short reply.
      max_tokens: 1024,
      system: HIGHBEE_SYSTEM_PROMPT,
      messages,
    })

    const text = response.content
      .flatMap((block) => (block.type === 'text' ? [block.text] : []))
      .join('')
      .trim()

    if (response.stop_reason === 'refusal' || !text) {
      return Response.json({ message: FALLBACK })
    }

    return Response.json({ message: text })
  } catch (error) {
    if (error instanceof Anthropic.APIError) {
      console.error(`[chat] API error ${error.status}:`, error.message)
    } else {
      console.error('[chat] Request failed:', error)
    }
    return Response.json({ message: FALLBACK }, { status: 502 })
  }
}
