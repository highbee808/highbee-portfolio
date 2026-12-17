'use client'

import type { ReactNode } from 'react'

interface MarqueeProps {
  children: ReactNode
  duration?: number
  reverse?: boolean
  className?: string
}

/**
 * Infinite marquee band. Content is duplicated for a seamless loop.
 */
export function Marquee({ children, duration = 30, reverse = false, className = '' }: MarqueeProps) {
  return (
    <div
      className={`overflow-hidden ${reverse ? 'marquee-reverse' : ''} ${className}`}
      style={{ ['--marquee-duration' as string]: `${duration}s` }}
      aria-hidden="true"
    >
      <div className="marquee-track">
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center">{children}</div>
      </div>
    </div>
  )
}
