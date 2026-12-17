'use client'

import { usePathname } from 'next/navigation'
import { ChatWidget } from '@/components/chat/chat-widget'
import { CustomCursor } from '@/components/ui/custom-cursor'
import { ScrollProgress } from '@/components/ui/scroll-progress'
import { StickyHeader } from '@/components/ui/sticky-header'

export function SiteChrome() {
  const pathname = usePathname()
  const isDiscoveryRoute = pathname.startsWith('/discovery')
  // Pages built on the new Highbee design system bring their own chrome.
  const isDesignSystemRoute = pathname.startsWith('/style-guide')

  if (isDiscoveryRoute || isDesignSystemRoute) {
    return null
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
