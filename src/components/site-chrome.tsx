'use client'

import { usePathname } from 'next/navigation'
import { ChatWidget } from '@/components/chat/chat-widget'
import { CustomCursor } from '@/components/ui/custom-cursor'
import { ScrollProgress } from '@/components/ui/scroll-progress'
import { StickyHeader } from '@/components/ui/sticky-header'

export function SiteChrome() {
  const pathname = usePathname()
  if (pathname.startsWith('/discovery') || pathname.startsWith('/style-guide')) {
    return null
  }

  // The homepage is built on the new design system and brings its own header;
  // it shares the chat assistant, which is styled with the same tokens.
  if (pathname === '/') {
    return <ChatWidget />
  }

  return (
    <>
      <CustomCursor />
      <ScrollProgress />
      <StickyHeader />
      <ChatWidget />
    </>
  )
}
