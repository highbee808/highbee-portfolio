'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useReducedMotion } from 'framer-motion'
import { Pause, Play, Plus } from 'lucide-react'
import { Ledger, Period, Status, cx } from './primitives'
import { AppScreen, RENTRIGHT_APP, RENTRIGHT_WEB, RentRightAppIcon, WebScreen } from './rentright'
import { Stage } from './rentright-story'
import type { Milestone } from './journey'
import { useLargeScreen } from './use-large-screen'

/*
 * How a project runs, as a stepper (after Crisp's four-step section, found on
 * 21st.dev). On large screens the steps advance on their own with a progress
 * bar while a panel beside them shows the step on RentRight. The bar is a CSS
 * animation, so nothing re-renders per frame; it holds while the pointer or
 * focus is inside, while the section is off screen, and when paused. On small
 * screens and with reduced motion nothing moves. Small screens start with every
 * step folded; a step opens on tap and carries its own panel.
 */

export type ProcessStep = {
  step: string
  detail: string
  gets: readonly string[]
  panel: string
  caption: string
}

type Fact = { label: string; value: string }

const STEP_MS = 7000
const pad = (n: number) => String(n).padStart(2, '0')

const BRIEF = [
  ['The idea', 'Two or three sentences'],
  ['Who it’s for', 'Your first customers'],
  ['First version', 'The smallest one worth launching'],
  ['The plan', 'Scope, timeline and price'],
] as const

function Sheet({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-[420px] rounded-hb-lg border border-hb-line bg-hb-surface p-5 shadow-[var(--hb-shadow-lg)] sm:p-7">
      {children}
    </div>
  )
}

function StepVisual({
  index,
  journey,
  facts,
}: {
  index: number
  journey: readonly Milestone[]
  facts: readonly Fact[]
}) {
  switch (index) {
    case 0:
      return (
        <Sheet>
          <div className="flex items-center justify-between">
            <span className="hb-label">Brief</span>
            <span aria-hidden className="hb-dot" />
          </div>
          <p className="hb-h2 mt-6">
            Your business
            <Period />
          </p>
          <dl className="mt-6 border-t border-hb-line">
            {BRIEF.map(([term, value]) => (
              <div
                key={term}
                className="grid gap-1 border-b border-hb-line py-3 sm:grid-cols-[7.25rem_1fr] sm:gap-3"
              >
                <dt className="hb-label !text-[10.5px] sm:self-center">{term}</dt>
                <dd className="text-[14px] text-hb-ink">{value}</dd>
              </div>
            ))}
          </dl>
        </Sheet>
      )
    case 1:
      // The same real screen in both themes: each phone forces its own theme.
      return (
        <div className="flex items-end justify-center gap-[8%]">
          {(['light', 'dark'] as const).map((theme, i) => (
            <figure key={theme} className={cx('w-[40%] max-w-[210px]', i === 1 && '-translate-y-[6%]')}>
              <div data-theme={theme}>
                <AppScreen screen={RENTRIGHT_APP.home} width={210} />
              </div>
              <figcaption className="hb-label mt-4 text-center">{theme === 'light' ? 'Light' : 'Dark'}</figcaption>
            </figure>
          ))}
        </div>
      )
    case 2:
      return (
        <div className="relative pb-[5%] pr-[17%]">
          <WebScreen screen={RENTRIGHT_WEB.overview} sizes="(min-width: 1024px) 560px, 85vw" />
          <div className="absolute bottom-0 right-0 w-[27%] max-w-[170px]">
            <AppScreen screen={RENTRIGHT_APP.units} width={170} />
          </div>
        </div>
      )
    case 3:
      return (
        <Sheet>
          <div className="flex items-center gap-4">
            <RentRightAppIcon size={60} />
            <div>
              <p className="hb-h2">RentRight</p>
              <p className="hb-small mt-1">Rent records for landlords and tenants</p>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            <Status tone="live">Live on web</Status>
            <Status tone="live">Live on App Store</Status>
          </div>
          <Ledger rows={[...facts]} className="mt-6" />
        </Sheet>
      )
    default:
      return (
        <Sheet>
          <p className="hb-label">RentRight so far</p>
          <ol className="relative mt-6 space-y-5">
            <span aria-hidden className="absolute bottom-2 left-[5px] top-2 w-px bg-hb-line-strong" />
            {journey.map((m) => (
              <li key={m.title} className="relative pl-8">
                <span
                  aria-hidden
                  className={cx(
                    'absolute left-0 top-1.5 size-[11px] rounded-full',
                    m.state === 'done' && 'bg-hb-ink',
                    m.state === 'live' && 'hb-dot-pulse bg-hb-signal',
                    m.state === 'next' && 'border border-hb-ink-2 bg-hb-surface',
                  )}
                />
                <p className="text-[15px] font-semibold tracking-[-0.015em] text-hb-ink">{m.title}</p>
                <p className="hb-small">
                  {m.when} · {m.detail}
                </p>
              </li>
            ))}
          </ol>
        </Sheet>
      )
  }
}

export function ProcessStepper({
  steps,
  journey,
  facts,
  className,
}: {
  steps: readonly ProcessStep[]
  journey: readonly Milestone[]
  facts: readonly Fact[]
  className?: string
}) {
  const [active, setActive] = useState(0)
  // Small screens only: steps open and close on their own
  const [open, setOpen] = useState<readonly number[]>([])
  // Bumped on every selection so the progress animations restart
  const [cycle, setCycle] = useState(0)
  const [paused, setPaused] = useState(false)
  const [held, setHeld] = useState(false)
  const [inView, setInView] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const large = useLargeScreen()
  const reduce = useReducedMotion()

  const auto = large && !reduce
  const running = auto && !paused && !held && inView

  useEffect(() => {
    const el = rootRef.current
    if (!el || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const select = (i: number) => {
    setActive(i)
    setCycle((c) => c + 1)
  }
  const next = () => select((active + 1) % steps.length)
  const press = (i: number) => {
    if (large) select(i)
    else setOpen((o) => (o.includes(i) ? o.filter((n) => n !== i) : [...o, i]))
  }

  const timing = {
    animationDuration: `${STEP_MS}ms`,
    animationPlayState: running ? 'running' : 'paused',
  } as const

  return (
    <div
      ref={rootRef}
      className={cx('grid items-start gap-6 lg:grid-cols-12', className)}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocusCapture={() => setHeld(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHeld(false)
      }}
    >
      <ol className="space-y-2 lg:col-span-5">
        {steps.map((s, i) => {
          const on = large ? i === active : open.includes(i)
          return (
            <li
              key={s.step}
              className={cx(
                'relative rounded-hb-lg border transition-[background-color,border-color,box-shadow] duration-[var(--hb-base)] ease-[var(--hb-ease)]',
                on
                  ? 'border-hb-line-strong bg-hb-surface shadow-[var(--hb-shadow-sm)]'
                  : 'border-hb-line hover:border-hb-line-strong',
              )}
            >
              <h3>
                <button
                  type="button"
                  onClick={() => press(i)}
                  aria-expanded={on}
                  aria-controls={`process-step-${i}`}
                  className="flex w-full items-center gap-4 px-5 py-4 text-left after:absolute after:inset-0 after:rounded-hb-lg after:content-['']"
                >
                  <span
                    className={cx(
                      'hb-data inline-flex h-7 min-w-11 items-center justify-center rounded-full border px-2.5 transition-colors duration-[var(--hb-base)]',
                      on ? 'border-hb-ink bg-hb-ink text-hb-on-ink' : 'border-hb-line-strong text-hb-ink-2',
                    )}
                  >
                    {pad(i + 1)}
                  </span>
                  <span className="text-[19px] font-semibold tracking-[-0.02em] text-hb-ink">{s.step}</span>
                  <Plus
                    aria-hidden
                    className={cx(
                      'ml-auto size-5 shrink-0 text-hb-ink-2 transition-transform duration-[var(--hb-base)] ease-[var(--hb-ease)] motion-reduce:transition-none lg:hidden',
                      on && 'rotate-45',
                    )}
                  />
                </button>
              </h3>

              <div
                id={`process-step-${i}`}
                inert={!on}
                className={cx(
                  'grid transition-[grid-template-rows] duration-[var(--hb-slow)] ease-[var(--hb-ease)] motion-reduce:transition-none',
                  on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                )}
              >
                <div className="overflow-hidden">
                  <div className="px-5 pb-5 sm:pl-[5.75rem]">
                    <p className="hb-body max-w-[44ch]">{s.detail}</p>
                    <ul className="mt-4 space-y-2">
                      {s.gets.map((g) => (
                        <li key={g} className="flex items-center gap-3 text-[14px] text-hb-ink">
                          <span aria-hidden className="h-px w-3 bg-hb-ink-3" />
                          {g}
                        </li>
                      ))}
                    </ul>

                    {/* Below lg each step carries its own panel */}
                    <Stage className="relative mt-6 px-5 py-8 sm:px-8 lg:hidden">
                      <div className="relative">
                        <StepVisual index={i} journey={journey} facts={facts} />
                      </div>
                      <p className="hb-small relative mt-6">{s.caption}</p>
                    </Stage>

                    {auto && (
                      <span aria-hidden className="mt-5 block h-0.5 overflow-hidden rounded-full bg-hb-line-strong">
                        {on && (
                          <span
                            key={cycle}
                            className="hb-fill block h-full bg-hb-signal"
                            style={timing}
                            onAnimationEnd={next}
                          />
                        )}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </li>
          )
        })}
      </ol>

      {/* The panel, large screens only */}
      <div className="hidden lg:col-span-7 lg:block">
        <Stage className="relative h-[620px]">
          <div className="absolute inset-x-6 top-5 flex items-center justify-between">
            <span className="hb-label">{steps[active].panel}</span>
            <span className="hb-data text-hb-ink">
              {pad(active + 1)} <span className="text-hb-ink-3">/ {pad(steps.length)}</span>
            </span>
          </div>

          {steps.map((s, i) => (
            <div
              key={s.step}
              inert={i !== active}
              className={cx(
                'absolute inset-0 grid place-items-center px-12 pb-24 pt-16 transition-[opacity,transform] duration-[var(--hb-slow)] ease-[var(--hb-ease)] motion-reduce:translate-y-0 motion-reduce:transition-opacity',
                i === active && 'opacity-100',
                i < active && 'pointer-events-none -translate-y-8 opacity-0',
                i > active && 'pointer-events-none translate-y-8 opacity-0',
              )}
            >
              <div className="w-full max-w-[600px]">
                <StepVisual index={i} journey={journey} facts={facts} />
              </div>
            </div>
          ))}

          <div className="absolute inset-x-6 bottom-5 flex items-center gap-4">
            {auto && (
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? 'Play the steps' : 'Pause the steps'}
                className="relative grid size-11 shrink-0 place-items-center rounded-full border border-hb-line bg-hb-surface text-hb-ink shadow-[var(--hb-shadow-sm)] transition-colors hover:border-hb-line-strong"
              >
                <svg aria-hidden viewBox="0 0 44 44" className="absolute inset-0 size-full -rotate-90">
                  <circle
                    key={cycle}
                    cx="22"
                    cy="22"
                    r="20.5"
                    fill="none"
                    stroke="var(--hb-signal)"
                    strokeWidth="1.5"
                    pathLength={1}
                    strokeDasharray="1"
                    className="hb-ring"
                    style={timing}
                  />
                </svg>
                {paused ? (
                  <Play className="size-3.5 translate-x-px" fill="currentColor" />
                ) : (
                  <Pause className="size-3.5" fill="currentColor" />
                )}
              </button>
            )}
            <p className="hb-small max-w-[52ch]">{steps[active].caption}</p>
          </div>
        </Stage>
      </div>
    </div>
  )
}
