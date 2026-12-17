'use client'

import Link from 'next/link'
import { ArrowUpRight, ArrowUp } from 'lucide-react'
import { Marquee } from '@/components/ui/marquee'
import { FadeUp } from '@/components/ui/reveal'

const socialLinks = [
  { name: 'GitHub', href: 'https://github.com/highbee808' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/highbee' },
  { name: 'Twitter', href: 'https://x.com/Highbee_Realest' },
]

const navLinks = [
  { name: 'About', href: '/#about' },
  { name: 'Projects', href: '/#projects' },
  { name: 'Blog', href: '/blog' },
  { name: 'Resume', href: '/resume' },
  { name: 'Contact', href: '/#contact' },
]

const serviceLinks = [
  { name: 'All Services', href: '/services' },
  { name: 'AI Integration', href: '/services/ai-integration' },
  { name: 'Claude AI Integration', href: '/services/claude-ai-integration' },
  { name: 'Next.js Developer Nigeria', href: '/services/nextjs-developer-nigeria' },
  { name: 'MVP Development', href: '/services/mvp-development' },
]

export function Footer() {
  const currentYear = new Date().getFullYear()

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="relative overflow-hidden bg-canvas border-t border-line">
      {/* CTA marquee */}
      <Link href="/#contact" aria-label="Go to contact section" className="block group border-b border-line py-8 md:py-12">
        <Marquee duration={22}>
          {[...Array(4)].map((_, i) => (
            <span key={i} className="flex items-center shrink-0">
              <span className="display text-[clamp(2.5rem,7vw,6rem)] text-ink px-8 whitespace-nowrap group-hover:text-brand transition-colors duration-500">
                LET&apos;S WORK TOGETHER
              </span>
              <span className="serif-accent text-[clamp(2rem,5vw,4rem)] text-brand px-4">→</span>
            </span>
          ))}
        </Marquee>
      </Link>

      <div className="max-w-[1600px] mx-auto px-5 md:px-10 pt-14 md:pt-20 pb-8">
        <FadeUp>
          <div className="grid grid-cols-2 md:grid-cols-12 gap-10 mb-16 md:mb-24">
            {/* Brand */}
            <div className="col-span-2 md:col-span-5">
              <p className="font-display font-bold text-2xl text-ink mb-4">
                HIGHBEE<span className="text-brand">*</span>
              </p>
              <p className="text-ink/50 text-sm leading-relaxed max-w-xs">
                Full-Stack Developer & AI Integration Specialist. Building the future,
                one line of code at a time.
              </p>
              <div className="mt-6 flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-emerald-500">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Available for projects
              </div>
            </div>

            {/* Navigation */}
            <div className="md:col-span-2">
              <p className="eyebrow text-ink/40 mb-5">Menu</p>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-ink/60 hover:text-ink transition-colors link-underline"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="md:col-span-3">
              <p className="eyebrow text-ink/40 mb-5">Services</p>
              <ul className="space-y-3">
                {serviceLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-ink/60 hover:text-ink transition-colors link-underline"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Socials */}
            <div className="md:col-span-2">
              <p className="eyebrow text-ink/40 mb-5">Socials</p>
              <ul className="space-y-3">
                {socialLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1 text-sm text-ink/60 hover:text-ink transition-colors link-underline"
                    >
                      {link.name}
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="mailto:hello@highbee.dev"
                    className="text-sm text-ink/60 hover:text-ink transition-colors link-underline"
                  >
                    hello@highbee.dev
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </FadeUp>

        {/* Giant wordmark */}
        <div className="relative select-none pointer-events-none overflow-hidden" aria-hidden="true">
          <p className="display text-[clamp(4rem,16.5vw,16rem)] leading-[0.8] text-ink/[0.06] whitespace-nowrap text-center">
            HIGHBEE
          </p>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-line mt-2 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-[11px] uppercase tracking-widest text-ink/35">
            © {currentYear} Highbee — Lagos, Nigeria
          </p>
          <button
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-ink/50 hover:text-ink transition-colors"
          >
            Back to top
            <span className="w-8 h-8 rounded-full border border-line flex items-center justify-center group-hover:border-brand group-hover:text-brand transition-colors">
              <ArrowUp className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  )
}
