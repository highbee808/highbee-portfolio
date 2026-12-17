'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { ThemeSwitch } from './interactive'
import { NAV_LINKS, SiteNav } from './patterns'

/** Sticky site header. Below md the links move into a menu with the theme switch. */
export function SiteHeader() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    const wide = window.matchMedia('(min-width: 768px)')
    const onWide = () => {
      if (wide.matches) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    return () => {
      window.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onWide)
    }
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b border-hb-line bg-[color-mix(in_oklab,var(--hb-canvas)_82%,transparent)] backdrop-blur-xl">
      <SiteNav
        className="hb-container"
        menu={
          <button
            type="button"
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
            className="grid size-9 place-items-center rounded-full border border-hb-line-strong text-hb-ink transition-colors hover:border-hb-ink md:hidden"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        }
      />
      {open && (
        <div id="site-menu" className="hb-container border-t border-hb-line pb-8 pt-2 md:hidden">
          <ul>
            {NAV_LINKS.map((l) => (
              <li key={l.label} className="border-b border-hb-line">
                <Link href={l.href} onClick={() => setOpen(false)} className="hb-h1 block py-4">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex items-center justify-between gap-4">
            <span className="hb-label">Theme</span>
            <ThemeSwitch />
          </div>
        </div>
      )}
    </header>
  )
}
