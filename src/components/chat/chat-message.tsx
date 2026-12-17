'use client'

import type { ReactNode } from 'react'
import { cx } from '@/components/ds/primitives'

export interface ChatTurn {
  role: 'user' | 'assistant'
  content: string
}

// Web addresses, email addresses and bare domains such as rentright.live.
const LINK = /(https?:\/\/[^\s]+|[\w.+-]+@[\w-]+(?:\.[\w-]+)+|\b(?:[a-z0-9-]+\.)+(?:dev|live|com|ng|io|app)(?:\/[^\s]*)?)/gi
const TRAILING = /[.,;:!?)'"’”]+$/

function toHref(raw: string) {
  if (raw.includes('@') && !raw.startsWith('http')) return `mailto:${raw}`
  const url = raw.startsWith('http') ? raw : `https://${raw}`
  try {
    const { hostname, pathname, hash } = new URL(url)
    // Links back into this site stay in the same tab.
    if (hostname === 'highbee.dev' || hostname === 'www.highbee.dev') return `${pathname}${hash}` || '/'
  } catch {
    return null
  }
  return url
}

function linkify(text: string, onNavigate?: () => void): ReactNode[] {
  const parts: ReactNode[] = []
  let last = 0

  for (const match of text.matchAll(LINK)) {
    const start = match.index ?? 0
    const raw = match[0].replace(TRAILING, '')
    const href = toHref(raw)
    if (!href) continue

    if (start > last) parts.push(text.slice(last, start))
    const internal = href.startsWith('/')
    parts.push(
      <a
        key={start}
        href={href}
        target={internal || href.startsWith('mailto:') ? undefined : '_blank'}
        rel={internal ? undefined : 'noopener noreferrer'}
        onClick={internal ? onNavigate : undefined}
        className="underline decoration-current/40 underline-offset-[3px] transition-colors hover:decoration-current"
      >
        {raw}
      </a>
    )
    last = start + raw.length
  }

  if (last < text.length) parts.push(text.slice(last))
  return parts
}

export function ChatMessage({ message, onNavigate }: { message: ChatTurn; onNavigate?: () => void }) {
  const isUser = message.role === 'user'

  return (
    <div className={cx('flex', isUser ? 'justify-end' : 'justify-start')}>
      <p
        className={cx(
          'max-w-[85%] whitespace-pre-wrap break-words rounded-hb-md px-4 py-2.5 text-[15px] leading-[1.55]',
          isUser
            ? 'rounded-br-hb-xs bg-hb-ink text-hb-on-ink'
            : 'rounded-bl-hb-xs border border-hb-line bg-hb-surface text-hb-ink'
        )}
      >
        <span className="sr-only">{isUser ? 'You: ' : 'Highbee: '}</span>
        {isUser ? message.content : linkify(message.content, onNavigate)}
      </p>
    </div>
  )
}
