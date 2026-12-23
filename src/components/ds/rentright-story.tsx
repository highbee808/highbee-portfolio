'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Plus } from 'lucide-react'
import { cx } from './primitives'
import { AppScreen, RENTRIGHT_APP, RENTRIGHT_WEB, Screenshot, WebScreen } from './rentright'
import { useLargeScreen } from './use-large-screen'

/*
 * RentRight told as a scroll story. On large screens the chapters scroll on
 * the left while the screens stay pinned on the right and change with the
 * chapter in the middle of the viewport (CSS sticky, after 21st.dev's
 * Sticky Scroll). On smaller screens the chapters fold: the first is open and
 * the rest open on tap, each with its own screens, so the page stays short.
 * Every screen is a real capture of rentright.live or the iOS app.
 */

type ChapterId = 'portfolio' | 'records' | 'tenants' | 'repairs' | 'iphone'

const CHAPTERS: { id: ChapterId; label: string; title: string; detail: string }[] = [
  {
    id: 'portfolio',
    label: 'Web app · Landlords',
    title: 'Every property on one screen',
    detail:
      'Landlords see the rent recorded this month, how full each property is and what changed recently, across everything they manage.',
  },
  {
    id: 'records',
    label: 'Web app · Records',
    title: 'Every payment, on the record',
    detail:
      'Each payment becomes a confirmed record with a receipt that the landlord and tenant can both open, save as a PDF or share on WhatsApp.',
  },
  {
    id: 'tenants',
    label: 'Web app · Tenants',
    title: 'Tenants see the same record',
    detail:
      'Tenants sign in to their rent, the next due date, their receipts and their landlord’s details, so proof of payment is always one sign-in away.',
  },
  {
    id: 'repairs',
    label: 'Web and iPhone · Repairs',
    title: 'Repairs, from report to resolved',
    detail:
      'A tenant reports a repair, the landlord accepts or declines it, and both follow it until it’s resolved, on the web or on iPhone.',
  },
  {
    id: 'iphone',
    label: 'iPhone app · Live',
    title: 'The whole business on iPhone',
    detail:
      'Units, tenants, shortlet arrivals and rent, in an iOS app that shares one record with the web app. Live on the App Store with a 5.0 rating; Android is next.',
  },
]

const WEB_SIZES = '(min-width: 1024px) 640px, 90vw'
const pad = (n: number) => String(n).padStart(2, '0')

function ChapterVisual({ id }: { id: ChapterId }) {
  switch (id) {
    case 'portfolio':
      return <WebScreen screen={RENTRIGHT_WEB.overview} sizes={WEB_SIZES} />
    case 'records':
      return (
        <div className="relative pb-[10%] pr-[18%]">
          <WebScreen screen={RENTRIGHT_WEB.records} sizes={WEB_SIZES} />
          <div className="absolute bottom-0 right-0 w-[31%] overflow-hidden rounded-hb-md border border-hb-line bg-hb-surface shadow-[var(--hb-shadow-lg)]">
            <div className="aspect-[940/1560]">
              <Screenshot screen={RENTRIGHT_WEB.receipt} sizes="(min-width: 1024px) 200px, 30vw" cover />
            </div>
          </div>
        </div>
      )
    case 'tenants':
      return <WebScreen screen={RENTRIGHT_WEB.tenantHome} sizes={WEB_SIZES} />
    case 'repairs':
      return (
        <div className="relative pr-[20%]">
          <WebScreen screen={RENTRIGHT_WEB.tenantMaintenance} sizes={WEB_SIZES} />
          <div className="absolute right-0 top-1/2 w-[30%] max-w-[200px] -translate-y-1/2">
            <AppScreen screen={RENTRIGHT_APP.maintenance} width={200} />
          </div>
        </div>
      )
    case 'iphone':
      return (
        <div className="flex items-end justify-center gap-[6%]">
          <div className="w-[38%] max-w-[200px] -rotate-[4deg] translate-y-[6%]">
            <AppScreen screen={RENTRIGHT_APP.units} width={200} />
          </div>
          <div className="w-[42%] max-w-[220px]">
            <AppScreen screen={RENTRIGHT_APP.home} width={220} />
          </div>
        </div>
      )
  }
}

/** The tinted, gridded backdrop the screens sit on. */
export function Stage({ className, children }: { className: string; children: ReactNode }) {
  // className carries the position (relative or sticky): cx doesn't merge clashing classes.
  return (
    <div className={cx('overflow-hidden rounded-hb-xl border border-hb-line bg-hb-muted', className)}>
      <div aria-hidden className="hb-grid-lines absolute inset-0 opacity-60" />
      {children}
    </div>
  )
}

export function RentRightStory({ className }: { className?: string }) {
  const [active, setActive] = useState(0)
  // Small screens only. Chapters open and close on their own, so opening one
  // never moves the row that was just tapped.
  const [open, setOpen] = useState<readonly number[]>([0])
  const large = useLargeScreen()
  const chapterRefs = useRef<(HTMLLIElement | null)[]>([])

  // The chapter crossing the middle of the viewport is the active one.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index))
        }
      },
      { rootMargin: '-50% 0px -50% 0px' }
    )
    chapterRefs.current.forEach((el) => el && observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div className={cx('grid grid-cols-1 gap-6 lg:grid-cols-12', className)}>
      {/* Chapters */}
      <ol className="border-t border-hb-line lg:col-span-5 lg:border-t-0">
        {CHAPTERS.map((chapter, i) => {
          const shown = large || open.includes(i)
          return (
            <li
              key={chapter.id}
              ref={(el) => {
                chapterRefs.current[i] = el
              }}
              data-index={i}
              className="border-b border-hb-line lg:flex lg:min-h-[64svh] lg:flex-col lg:justify-center lg:border-b-0"
            >
              <div
                className={cx(
                  'transition-[border-color,opacity] duration-[var(--hb-base)] ease-[var(--hb-ease)] lg:border-l-2 lg:pl-6',
                  i === active ? 'lg:border-hb-signal' : 'lg:border-hb-line lg:opacity-40'
                )}
              >
                <div className="relative py-5 pr-12 lg:py-0 lg:pr-0">
                  <p className="flex items-center gap-3">
                    <span className="hb-data text-hb-ink">{pad(i + 1)}</span>
                    <span className="hb-label">{chapter.label}</span>
                  </p>
                  <h3 className="hb-h1 mt-2 max-lg:text-[20px] max-lg:leading-[1.25] max-lg:tracking-[-0.02em] lg:mt-4 lg:max-w-[18ch]">
                    {large ? (
                      chapter.title
                    ) : (
                      <button
                        type="button"
                        aria-expanded={shown}
                        aria-controls={`rentright-chapter-${chapter.id}`}
                        onClick={() => setOpen((o) => (o.includes(i) ? o.filter((n) => n !== i) : [...o, i]))}
                        className="text-left after:absolute after:inset-0 after:content-[''] lg:pointer-events-none"
                      >
                        {chapter.title}
                      </button>
                    )}
                  </h3>
                  <Plus
                    aria-hidden
                    className={cx(
                      'absolute right-1 top-1/2 size-5 -translate-y-1/2 text-hb-ink-2 transition-transform duration-[var(--hb-base)] ease-[var(--hb-ease)] motion-reduce:transition-none lg:hidden',
                      shown && 'rotate-45'
                    )}
                  />
                </div>

                <div
                  id={`rentright-chapter-${chapter.id}`}
                  inert={!shown}
                  className={cx(
                    'grid transition-[grid-template-rows] duration-[var(--hb-slow)] ease-[var(--hb-ease)] motion-reduce:transition-none lg:grid-rows-[1fr]',
                    shown ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  )}
                >
                  <div className="min-w-0 overflow-hidden">
                    <p className="hb-body max-w-[42ch] lg:mt-4">{chapter.detail}</p>
                    {/* Below lg each chapter carries its own screens */}
                    <Stage className="relative mb-7 mt-5 px-5 py-8 sm:px-10 sm:py-12 lg:hidden">
                      <div className="relative mx-auto max-w-[560px]">
                        <ChapterVisual id={chapter.id} />
                      </div>
                    </Stage>
                  </div>
                </div>
              </div>
            </li>
          )
        })}
      </ol>

      {/* Pinned screens, large screens only */}
      <div className="hidden lg:col-span-7 lg:block">
        <Stage className="sticky top-24 h-[min(640px,calc(100svh-8rem))]">
          <div className="absolute inset-x-6 top-5 flex items-center justify-between">
            <span className="hb-label">{CHAPTERS[active].label}</span>
            <span className="hb-data text-hb-ink">
              {pad(active + 1)} <span className="text-hb-ink-3">/ {pad(CHAPTERS.length)}</span>
            </span>
          </div>

          {CHAPTERS.map((chapter, i) => (
            <div
              key={chapter.id}
              aria-hidden={i !== active}
              className={cx(
                'absolute inset-0 grid place-items-center px-10 pb-10 pt-16 transition-[opacity,transform] duration-[var(--hb-slow)] ease-[var(--hb-ease)] motion-reduce:translate-y-0 motion-reduce:transition-opacity',
                i === active && 'opacity-100',
                i < active && 'pointer-events-none -translate-y-8 opacity-0',
                i > active && 'pointer-events-none translate-y-8 opacity-0'
              )}
            >
              <div className="w-full max-w-[640px]">
                <ChapterVisual id={chapter.id} />
              </div>
            </div>
          ))}

          <div aria-hidden className="absolute inset-x-6 bottom-5 flex gap-1.5">
            {CHAPTERS.map((chapter, i) => (
              <span
                key={chapter.id}
                className={cx(
                  'h-0.5 flex-1 rounded-full transition-colors duration-[var(--hb-base)]',
                  i <= active ? 'bg-hb-ink' : 'bg-hb-line-strong'
                )}
              />
            ))}
          </div>
        </Stage>
      </div>
    </div>
  )
}
