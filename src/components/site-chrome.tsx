'use client'

import { usePathname } from 'next/navigation'
import { ChatWidget } from '@/components/chat/chat-widget'

/**
 * Site-wide extras. Every public page is built on the Highbee design system
 * and brings its own header, so the only shared piece is the chat assistant.
 * Client discovery forms, the style guide and the admin area go without it.
 */
export function SiteChrome() {
  const pathname = usePathname()
  if (['/discovery', '/style-guide', '/admin'].some((p) => pathname.startsWith(p))) {
    return null
  }
  // Never printed: the resume prints as a clean page.
  return (
    <div className="print:hidden">
      <ChatWidget />
    </div>
  )
}
