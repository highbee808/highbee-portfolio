'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUp, X } from 'lucide-react'
import { Wordmark } from '@/components/ds/primitives'
import { ChatMessage, type ChatTurn } from './chat-message'

interface StoredChat {
  messages: ChatTurn[]
  timestamp: number
}

// v2: conversations held under the old key were answered from the old brief.
const CHAT_STORAGE_KEY = 'highbee_chat_v2'
const CHAT_EXPIRY_DAYS = 7

const WELCOME: ChatTurn = {
  role: 'assistant',
  content:
    "Hi, I'm Highbee's assistant. Ask me about the four packages, how a project runs, or RentRight, the company we built for ourselves.",
}

const SUGGESTIONS = [
  'What can Highbee build for me?',
  'How is the price set?',
  'Tell me about RentRight',
  'I want to start a project',
]

const OFFLINE =
  "Sorry, I can't answer right now. You can send a brief from the Start a project form, or email hello@highbee.dev."

function loadStoredMessages(): ChatTurn[] {
  if (typeof window === 'undefined') return [WELCOME]
  try {
    const stored = localStorage.getItem(CHAT_STORAGE_KEY)
    if (!stored) return [WELCOME]
    const parsed: StoredChat = JSON.parse(stored)
    const days = (Date.now() - parsed.timestamp) / (1000 * 60 * 60 * 24)
    if (days > CHAT_EXPIRY_DAYS || !Array.isArray(parsed.messages) || parsed.messages.length === 0) {
      localStorage.removeItem(CHAT_STORAGE_KEY)
      return [WELCOME]
    }
    return parsed.messages
  } catch {
    return [WELCOME]
  }
}

interface Lead {
  name: string
  email: string
  projectType: string
  description: string
}

/** Reads the lead block the assistant adds once it has a name and email. */
function parseLead(content: string): Lead | null {
  const block = content.match(/\[LEAD_CAPTURED\]([\s\S]*?)\[\/LEAD_CAPTURED\]/)?.[1]
  if (!block) return null

  const field = (key: string) => block.match(new RegExp(`${key}:\\s*(.+)`))?.[1].trim() ?? ''
  const lead = {
    name: field('name'),
    email: field('email'),
    projectType: field('projectType'),
    description: field('description'),
  }

  const placeholder = Object.values(lead).some(
    (v) => !v || v.includes('{') || v.includes('}') || v.toLowerCase().startsWith('their ')
  )
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(lead.email)
  return placeholder || !validEmail ? null : lead
}

/** Removes lead blocks, including half-written ones, before a reply is shown. */
function stripLead(content: string) {
  return content
    .replace(/\[LEAD_CAPTURED\][\s\S]*?\[\/LEAD_CAPTURED\]/g, '')
    .replace(/\[LEAD_CAPTURED\][\s\S]*/g, '')
    .replace(/\[\/?LEAD[^\]]*\]/g, '')
    .trim()
}

async function sendLead(lead: Lead) {
  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: lead.name,
        email: lead.email,
        stage: 'From the site chat',
        needs: lead.projectType ? [lead.projectType] : [],
        message: `${lead.description}\n\nCaptured by the chat assistant on highbee.dev.`,
      }),
    })
    if (!response.ok) console.error('[chat] Lead email failed:', response.status)
  } catch (error) {
    console.error('[chat] Lead email failed:', error)
  }
}

export function ChatWindow({ onClose }: { onClose: () => void }) {
  const [messages, setMessages] = useState<ChatTurn[]>(() => loadStoredMessages())
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const reduceMotion = useReducedMotion()

  // Full-screen on phones: lock the page behind it. Desktop keeps scrolling.
  useEffect(() => {
    if (!window.matchMedia('(max-width: 639px)').matches) {
      inputRef.current?.focus()
      return
    }
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  useEffect(() => {
    if (messages.length <= 1) return
    const stored: StoredChat = { messages, timestamp: Date.now() }
    localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(stored))
  }, [messages])

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    el.scrollTo({ top: el.scrollHeight, behavior: messages.length > 1 ? 'smooth' : 'auto' })
  }, [messages, isLoading])

  const startOver = () => {
    localStorage.removeItem(CHAT_STORAGE_KEY)
    setMessages([WELCOME])
    inputRef.current?.focus()
  }

  const send = async (text?: string) => {
    const content = (text ?? input).trim()
    if (!content || isLoading) return

    const next: ChatTurn[] = [...messages, { role: 'user', content }]
    setMessages(next)
    setInput('')
    setIsLoading(true)

    let reply = OFFLINE
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next }),
      })
      const data = await response.json().catch(() => null)
      if (response.ok && typeof data?.message === 'string') {
        const lead = parseLead(data.message)
        if (lead) void sendLead(lead)
        reply = stripLead(data.message) || OFFLINE
      }
    } catch (error) {
      console.error('[chat] Request failed:', error)
    }

    setMessages((prev) => [...prev, { role: 'assistant', content: reply }])
    setIsLoading(false)
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    void send()
  }

  return (
    <motion.div
      role="dialog"
      aria-label="Chat with Highbee"
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
      transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformOrigin: 'bottom right' }}
      className="hb fixed inset-0 z-[60] flex h-[100dvh] flex-col overflow-hidden bg-hb-canvas text-hb-ink print:hidden sm:inset-auto sm:bottom-[88px] sm:right-6 sm:h-[min(620px,calc(100dvh-120px))] sm:w-[400px] sm:rounded-hb-lg sm:border sm:border-hb-line-strong sm:shadow-[var(--hb-shadow-lg)]"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-4 border-b border-hb-line px-5 pb-4 pt-[max(16px,env(safe-area-inset-top))] sm:pt-4">
        <div className="min-w-0">
          <div className="flex items-baseline gap-2.5">
            <Wordmark size="sm" />
            <span className="hb-label">Assistant</span>
          </div>
          <p className="mt-1.5 text-[13px] leading-snug text-hb-ink-3">
            AI answers. Ibrahim reads every brief.
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          {messages.length > 1 && (
            <button
              type="button"
              onClick={startOver}
              className="h-9 rounded-full px-3 text-[13px] font-medium text-hb-ink-2 transition-colors hover:bg-hb-muted hover:text-hb-ink"
            >
              Start over
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close chat"
            className="grid h-9 w-9 place-items-center rounded-full border border-hb-line text-hb-ink-2 transition-colors hover:border-hb-line-strong hover:text-hb-ink"
          >
            <X className="h-4 w-4" aria-hidden />
          </button>
        </div>
      </div>

      {/* Conversation */}
      <div
        ref={scrollRef}
        role="log"
        aria-live="polite"
        aria-busy={isLoading}
        className="flex-1 space-y-3 overflow-y-auto overscroll-contain px-5 py-5"
      >
        {messages.map((m, i) => (
          <ChatMessage key={i} message={m} onNavigate={onClose} />
        ))}

        {isLoading && (
          <div className="flex justify-start" aria-label="Highbee is typing">
            <div className="flex items-center gap-1.5 rounded-hb-md rounded-bl-hb-xs border border-hb-line bg-hb-surface px-4 py-3.5">
              {[0, 150, 300].map((delay) => (
                <span
                  key={delay}
                  className="h-1.5 w-1.5 rounded-full bg-hb-ink-3 motion-safe:animate-pulse"
                  style={{ animationDelay: `${delay}ms` }}
                />
              ))}
            </div>
          </div>
        )}

        {messages.length === 1 && !isLoading && (
          <div className="pt-3">
            <p className="hb-label mb-3">Try asking</p>
            <div className="flex flex-wrap gap-2">
              {SUGGESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => void send(q)}
                  className="rounded-full border border-hb-line-strong px-3.5 py-2 text-left text-[13px] font-medium text-hb-ink transition-colors hover:border-hb-ink hover:bg-hb-muted"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Composer */}
      <form
        onSubmit={onSubmit}
        className="flex items-center gap-2 border-t border-hb-line px-3 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] sm:px-4 sm:pb-4 sm:pt-4"
      >
        <label htmlFor="chat-input" className="sr-only">
          Your message
        </label>
        <input
          id="chat-input"
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask a question"
          maxLength={2000}
          autoComplete="off"
          enterKeyHint="send"
          className="h-12 min-w-0 flex-1 rounded-full border border-hb-line-strong bg-hb-surface px-4 text-base text-hb-ink outline-none transition-colors placeholder:text-hb-ink-3 focus:border-hb-ink sm:text-sm"
        />
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          aria-label="Send"
          className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-hb-ink text-hb-on-ink transition-opacity disabled:cursor-not-allowed disabled:opacity-30"
        >
          <ArrowUp className="h-5 w-5" aria-hidden />
        </button>
      </form>
    </motion.div>
  )
}
