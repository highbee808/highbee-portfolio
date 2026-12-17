'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, useReducedMotion } from 'framer-motion'
import { cx } from './primitives'

export type NavLink = { label: string; href: string }

/**
 * Desktop menu: the links sit in one pill, and the current one is raised on a
 * surface chip that slides between them. On the homepage the chip follows the
 * section in the middle of the screen; on project pages it marks Projects.
 */
export function NavLinks({ links, className }: { links: readonly NavLink[]; className?: string }) {
  const pathname = usePathname()
  const reduce = useReducedMotion()
  const [inView, setInView] = useState<string | null>(null)

  useEffect(() => {
    if (pathname !== '/' || !('IntersectionObserver' in window)) return
    const sections = links
      .map((l) => document.getElementById(l.href.split('#')[1] ?? ''))
      .filter((el): el is HTMLElement => el !== null)
    const visible = new Set<string>()
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target.id)
          else visible.delete(e.target.id)
        }
        setInView(sections.find((s) => visible.has(s.id))?.id ?? null)
      },
      // A thin band across the middle of the viewport
      { rootMargin: '-45% 0px -54% 0px' },
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [pathname, links])

  const active =
    pathname === '/'
      ? inView && `/#${inView}`
      : pathname.startsWith('/projects')
        ? '/projects'
        : null

  return (
    <ul className={cx('items-center rounded-full border border-hb-line bg-hb-muted p-1', className)}>
      {links.map((l) => {
        const on = active === l.href
        return (
          <li key={l.label} className="relative">
            {on && (
              <motion.span
                layoutId="hb-nav-chip"
                aria-hidden
                transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 36 }}
                className="absolute inset-0 rounded-full border border-hb-line bg-hb-surface shadow-[var(--hb-shadow-sm)]"
              />
            )}
            <Link
              href={l.href}
              aria-current={on ? 'location' : undefined}
              className={cx(
                'relative z-[1] inline-flex h-9 items-center rounded-full px-4 text-[15px] font-semibold tracking-[-0.015em] text-hb-ink transition-colors',
                !on && 'hover:bg-[color-mix(in_oklab,var(--hb-surface)_60%,transparent)]',
              )}
            >
              {l.label}
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
