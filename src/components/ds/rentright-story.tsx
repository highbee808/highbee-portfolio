'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { cx } from './primitives'
import { AppScreen, RENTRIGHT_APP, RENTRIGHT_WEB, Screenshot, WebScreen } from './rentright'

/*
 * RentRight told as a scroll story. On large screens the chapters scroll on
 * the left while the screens stay pinned on the right and change with the
 * chapter in the middle of the viewport (CSS sticky, after 21st.dev's
 * Sticky Scroll). On smaller screens each chapter shows its own screens.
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
      <ol className="lg:col-span-5">
        {CHAPTERS.map((chapter, i) => (
          <li
            key={chapter.id}
            ref={(el) => {
              chapterRefs.current[i] = el
            }}
            data-index={i}
            className="flex flex-col justify-center py-10 first:pt-0 lg:min-h-[64svh] lg:py-0"
          >
            {/* Below lg each chapter carries its own screens */}
            <Stage className="relative mb-8 px-5 py-8 sm:px-10 sm:py-12 lg:hidden">
              <div className="relative mx-auto max-w-[560px]">
                <ChapterVisual id={chapter.id} />
              </div>
            </Stage>

            <div
              className={cx(
                'border-l-2 pl-6 transition-[border-color,opacity] duration-[var(--hb-base)] ease-[var(--hb-ease)]',
                i === active ? 'border-hb-signal' : 'border-hb-line lg:opacity-40'
              )}
            >
              <p className="flex items-center gap-3">
                <span className="hb-data text-hb-ink">{pad(i + 1)}</span>
                <span className="hb-label">{chapter.label}</span>
              </p>
              <h3 className="hb-h1 mt-4 max-w-[18ch]">{chapter.title}</h3>
              <p className="hb-body mt-4 max-w-[42ch]">{chapter.detail}</p>
            </div>
          </li>
        ))}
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
