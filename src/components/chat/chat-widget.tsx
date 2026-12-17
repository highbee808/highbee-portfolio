'use client'

import { useCallback, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { AnimatePresence } from 'framer-motion'
import { MessageCircle, X } from 'lucide-react'
import { cx } from '@/components/ds/primitives'
import { ChatWindow } from './chat-window'

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const launcherRef = useRef<HTMLButtonElement>(null)
  // The résumé page keeps the bottom of a phone screen clear for its PDF controls.
  const isResumePage = usePathname() === '/resume'

  const close = useCallback(() => {
    setIsOpen(false)
    requestAnimationFrame(() => launcherRef.current?.focus())
  }, [])

  return (
    <>
      <AnimatePresence>{isOpen && <ChatWindow onClose={close} />}</AnimatePresence>

      <button
        ref={launcherRef}
        type="button"
        onClick={() => (isOpen ? close() : setIsOpen(true))}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close chat' : 'Ask Highbee a question'}
        className={cx(
          'hb fixed bottom-5 right-5 z-40 h-12 items-center justify-center gap-2.5 rounded-full border border-hb-line-strong bg-hb-surface text-[15px] font-medium tracking-[-0.01em] text-hb-ink shadow-[var(--hb-shadow-lg)] transition-[border-color,transform] duration-[var(--hb-fast)] ease-[var(--hb-ease)] hover:border-hb-ink active:scale-[0.97] print:hidden sm:bottom-6 sm:right-6',
          isOpen ? 'hidden w-12 sm:inline-flex' : 'inline-flex w-12 sm:w-auto sm:pl-4 sm:pr-5',
          isResumePage && !isOpen && 'max-sm:hidden'
        )}
      >
        {isOpen ? (
          <X className="h-5 w-5" aria-hidden />
        ) : (
          <>
            <span className="relative sm:hidden">
              <MessageCircle className="h-5 w-5" aria-hidden />
              <span className="hb-dot absolute -right-0.5 -top-0.5 text-[14px]" aria-hidden />
            </span>
            <span className="hb-dot hb-dot-pulse hidden text-[14px] sm:inline-block" aria-hidden />
            <span className="hidden sm:inline">Ask Highbee</span>
          </>
        )}
      </button>
    </>
  )
}
