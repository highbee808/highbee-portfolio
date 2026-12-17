'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { ThemeToggle } from '@/components/theme/theme-toggle'

const EASE = [0.22, 1, 0.36, 1] as const

const menuLinks = [
  { name: 'Work', href: '#projects', index: '01', isExternal: false },
  { name: 'About', href: '#about', index: '02', isExternal: false },
  { name: 'Services', href: '#services', index: '03', isExternal: false },
  { name: 'Blog', href: '/blog', index: '04', isExternal: true },
  { name: 'Resume', href: '/resume', index: '05', isExternal: true },
  { name: 'Contact', href: '#contact', index: '06', isExternal: false },
]

function useLagosTime() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const update = () => {
      setTime(
        new Intl.DateTimeFormat('en-GB', {
          hour: '2-digit',
          minute: '2-digit',
          timeZone: 'Africa/Lagos',
        }).format(new Date())
      )
    }
    update()
    const id = setInterval(update, 30_000)
    return () => clearInterval(id)
  }, [])
  return time
}

export function StickyHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const pathname = usePathname()
  const router = useRouter()
  const time = useLagosTime()
  const isHome = pathname === '/'

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Body scroll lock when menu is open
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isMenuOpen])

  const goTo = (href: string, isExternal: boolean) => {
    setIsMenuOpen(false)
    if (isExternal) return
    if (!isHome) {
      router.push(`/${href}`)
      return
    }
    const element = document.querySelector(href)
    if (element) {
      setTimeout(() => element.scrollIntoView({ behavior: 'smooth' }), 100)
    }
  }

  return (
    <>
      <motion.header
        initial={{ y: -64, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled && !isMenuOpen
            ? 'backdrop-blur-xl bg-canvas/70 border-b border-line'
            : 'border-b border-transparent'
        }`}
      >
        <div className="max-w-[1600px] mx-auto px-5 md:px-10 h-16 flex items-center justify-between">
          {/* Wordmark */}
          <Link
            href="/"
            className="font-display font-bold tracking-tight text-ink text-lg leading-none group relative z-[61]"
            onClick={() => setIsMenuOpen(false)}
          >
            HIGHBEE
            <span className="text-brand transition-transform inline-block group-hover:rotate-45 duration-300">
              *
            </span>
          </Link>

          {/* Center — location/time, desktop only */}
          <div className="hidden lg:flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest text-ink/40">
            <span>Lagos, NG</span>
            <span className="w-1 h-1 rounded-full bg-brand" />
            {time && <span suppressHydrationWarning>{time} WAT</span>}
            <span className="w-1 h-1 rounded-full bg-brand" />
            <span className="flex items-center gap-1.5 text-emerald-500">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Open to work
            </span>
          </div>

          {/* Right — nav + toggles */}
          <div className="flex items-center gap-1.5 md:gap-3">
            <nav className="hidden md:flex items-center gap-1">
              {menuLinks.slice(0, 3).map((link) => (
                <button
                  key={link.name}
                  onClick={() => goTo(link.href, link.isExternal)}
                  className="px-3 py-2 text-sm text-ink/60 hover:text-ink transition-colors link-underline"
                >
                  {link.name}
                </button>
              ))}
              <button
                onClick={() => goTo('#contact', false)}
                className="ml-2 px-4 py-2 text-sm font-medium rounded-full bg-ink text-inverse hover:bg-brand hover:text-white transition-colors duration-300"
              >
                Let&apos;s talk
              </button>
            </nav>

            <ThemeToggle />

            {/* Menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
              className="relative z-[61] w-9 h-9 rounded-full border border-line flex flex-col items-center justify-center gap-[5px] hover:border-ink/40 transition-colors"
            >
              <motion.span
                animate={isMenuOpen ? { rotate: 45, y: 3.5 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.25 }}
                className="w-4 h-px bg-ink"
              />
              <motion.span
                animate={isMenuOpen ? { rotate: -45, y: -3.5 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.25 }}
                className="w-4 h-px bg-ink"
              />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Full-screen menu overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            key="menu-overlay"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.6, ease: EASE }}
            className="fixed inset-0 z-[55] bg-canvas"
          >
            <div className="h-full max-w-[1600px] mx-auto px-5 md:px-10 pt-28 pb-10 flex flex-col">
              <nav className="flex-1 flex flex-col justify-center gap-1 md:gap-2">
                {menuLinks.map((link, i) => (
                  <div key={link.name} className="overflow-hidden">
                    <motion.div
                      initial={{ y: '110%' }}
                      animate={{ y: 0 }}
                      exit={{ y: '110%' }}
                      transition={{ duration: 0.7, ease: EASE, delay: 0.15 + i * 0.06 }}
                    >
                      {link.isExternal ? (
                        <Link
                          href={link.href}
                          onClick={() => setIsMenuOpen(false)}
                          className="group flex items-baseline gap-4 md:gap-6 w-fit"
                        >
                          <span className="font-mono text-xs text-brand">{link.index}</span>
                          <span className="display text-[clamp(2.5rem,8vw,5.5rem)] text-ink/80 group-hover:text-ink group-hover:translate-x-3 transition-all duration-300 inline-block">
                            {link.name}
                          </span>
                        </Link>
                      ) : (
                        <button
                          onClick={() => goTo(link.href, link.isExternal)}
                          className="group flex items-baseline gap-4 md:gap-6 w-fit text-left"
                        >
                          <span className="font-mono text-xs text-brand">{link.index}</span>
                          <span className="display text-[clamp(2.5rem,8vw,5.5rem)] text-ink/80 group-hover:text-ink group-hover:translate-x-3 transition-all duration-300 inline-block">
                            {link.name}
                          </span>
                        </button>
                      )}
                    </motion.div>
                  </div>
                ))}
              </nav>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.5, duration: 0.4 }}
                className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-t border-line pt-6"
              >
                <div className="flex flex-col gap-1">
                  <span className="eyebrow text-ink/40">Get in touch</span>
                  <a
                    href="mailto:hello@highbee.dev"
                    className="text-ink text-lg link-underline w-fit"
                  >
                    hello@highbee.dev
                  </a>
                </div>
                <div className="flex items-center gap-5 text-sm text-ink/50">
                  <a href="https://github.com/highbee808" target="_blank" rel="noopener noreferrer" className="hover:text-ink transition-colors link-underline">GitHub</a>
                  <a href="https://www.linkedin.com/in/highbee" target="_blank" rel="noopener noreferrer" className="hover:text-ink transition-colors link-underline">LinkedIn</a>
                  <a href="https://x.com/Highbee_Realest" target="_blank" rel="noopener noreferrer" className="hover:text-ink transition-colors link-underline">Twitter</a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
