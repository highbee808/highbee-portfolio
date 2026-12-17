'use client'

import { useCallback, useEffect, useRef, useState, type ReactNode, type MouseEvent } from 'react'
import { flushSync } from 'react-dom'
import { Check, Copy, Moon, Sun } from 'lucide-react'
import { useTheme } from '@/components/theme/theme-provider'
import { cx } from './primitives'

type Theme = 'light' | 'dark'

/* ── Theme switch ─────────────────────────────────────────────────────
   Paper / Black segmented control. The new theme spreads out from the
   click point as a circle (View Transitions), with an instant fallback. */

type ViewTransitionDoc = Document & {
  startViewTransition?: (cb: () => void) => { ready: Promise<void>; finished: Promise<void> }
}

export function useThemeReveal() {
  const { setTheme } = useTheme()

  return useCallback(
    (next: Theme, origin?: { x: number; y: number }) => {
      const root = document.documentElement
      if (root.getAttribute('data-theme') === next) return

      const doc = document as ViewTransitionDoc
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (!doc.startViewTransition || reduce) {
        setTheme(next)
        return
      }

      const x = origin?.x ?? window.innerWidth / 2
      const y = origin?.y ?? 0
      const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))

      root.classList.add('hb-theme-switching')
      try {
        const transition = doc.startViewTransition(() => {
          flushSync(() => setTheme(next))
        })
        transition.ready
          .then(() => {
            root.animate(
              { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
              {
                duration: 680,
                easing: 'cubic-bezier(0.65, 0, 0.35, 1)',
                pseudoElement: '::view-transition-new(root)',
              },
            )
          })
          .catch(() => {})
        transition.finished.finally(() => root.classList.remove('hb-theme-switching'))
      } catch {
        root.classList.remove('hb-theme-switching')
        setTheme(next)
      }
    },
    [setTheme],
  )
}

export function ThemeSwitch({ className }: { className?: string }) {
  const { theme } = useTheme()
  const reveal = useThemeReveal()

  const choose = (next: Theme) => (event: MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX || rect.left + rect.width / 2
    const y = event.clientY || rect.top + rect.height / 2
    reveal(next, { x, y })
  }

  return (
    <div
      role="radiogroup"
      aria-label="Colour theme"
      className={cx(
        'hb-switch relative inline-grid grid-cols-2 rounded-full border border-hb-line bg-hb-muted p-0.5',
        className,
      )}
    >
      <span aria-hidden className="hb-switch-thumb absolute inset-y-0.5 left-0.5 w-[calc(50%-2px)] rounded-full bg-hb-surface shadow-[var(--hb-shadow-sm)] border border-hb-line" />
      {(
        [
          { value: 'light', label: 'Paper', Icon: Sun },
          { value: 'dark', label: 'Black', Icon: Moon },
        ] as const
      ).map(({ value, label, Icon }) => (
        <button
          key={value}
          type="button"
          role="radio"
          aria-checked={theme === value}
          onClick={choose(value)}
          className="relative z-[1] inline-flex h-8 items-center justify-center gap-1.5 rounded-full px-3 font-hb-mono text-[11px] font-medium uppercase tracking-[0.06em] text-hb-ink-2 transition-colors hover:text-hb-ink"
        >
          <Icon className="size-3.5" />
          <span className="hidden sm:inline">{label}</span>
          <span className="sr-only sm:hidden">{label}</span>
        </button>
      ))}
    </div>
  )
}

/* ── Side-by-side theme compare ──────────────────────────────────────
   Renders the same content in Paper and Black; drag (or use the arrow
   keys on the handle) to move the split. */

export function ThemeCompare({ children, className }: { children: ReactNode; className?: string }) {
  const [split, setSplit] = useState(50)
  const frame = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)

  const moveTo = useCallback((clientX: number) => {
    const rect = frame.current?.getBoundingClientRect()
    if (!rect) return
    const pct = ((clientX - rect.left) / rect.width) * 100
    setSplit(Math.min(96, Math.max(4, pct)))
  }, [])

  return (
    <div
      ref={frame}
      className={cx(
        'relative isolate overflow-hidden rounded-hb-xl border border-hb-line select-none [touch-action:pan-y]',
        className,
      )}
      onPointerDown={(e) => {
        dragging.current = true
        e.currentTarget.setPointerCapture(e.pointerId)
        moveTo(e.clientX)
      }}
      onPointerMove={(e) => dragging.current && moveTo(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
    >
      <div data-theme="light" className="hb">
        {children}
      </div>
      <div
        data-theme="dark"
        className="hb absolute inset-0"
        style={{ clipPath: `inset(0 0 0 ${split}%)` }}
        aria-hidden
        inert
      >
        {children}
      </div>

      {/* Labels */}
      <span data-theme="light" className="hb pointer-events-none absolute bottom-4 left-4 z-10 rounded-full border border-hb-line px-2.5 py-1 hb-label !text-hb-ink">
        Paper
      </span>
      <span data-theme="dark" className="hb pointer-events-none absolute bottom-4 right-4 z-10 rounded-full border border-hb-line px-2.5 py-1 hb-label !text-hb-ink">
        Black
      </span>

      {/* Handle */}
      <div
        className="absolute inset-y-0 z-20 w-px bg-hb-signal"
        style={{ left: `${split}%` }}
      >
        <div
          role="slider"
          tabIndex={0}
          aria-label="Move the split between Paper and Black"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(split)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') setSplit((s) => Math.max(4, s - 4))
            if (e.key === 'ArrowRight') setSplit((s) => Math.min(96, s + 4))
          }}
          className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full bg-hb-signal text-hb-on-signal shadow-[0_8px_24px_-8px_rgba(0,0,0,0.5)]"
        >
          <svg aria-hidden width="18" height="10" viewBox="0 0 18 10" fill="none">
            <path d="M5 1 1 5l4 4M13 1l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </div>
  )
}

/* ── Reveal on scroll ─────────────────────────────────────────────── */

export function RevealObserver() {
  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>('.hb-reveal:not(.is-in)')
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            io.unobserve(entry.target)
          }
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.06 },
    )
    items.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  return null
}

/* ── Choice chips ─────────────────────────────────────────────────── */

/**
 * Pill choices. Uncontrolled by default (the style guide demo); pass
 * `value` and `onChange` to drive it from a form. `single` keeps one pick.
 */
export function ChoiceGroup({
  label,
  options,
  value,
  onChange,
  single = false,
}: {
  label: string
  options: string[]
  value?: string[]
  onChange?: (next: string[]) => void
  single?: boolean
}) {
  const [inner, setInner] = useState<string[]>([options[1]])
  const picked = value ?? inner
  const toggle = (option: string) => {
    const on = picked.includes(option)
    const next = single ? [option] : on ? picked.filter((o) => o !== option) : [...picked, option]
    if (onChange) onChange(next)
    else setInner(next)
  }
  return (
    <fieldset className="flex flex-col gap-3">
      <legend className="mb-3 text-[13px] font-medium text-hb-ink">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const on = picked.includes(option)
          return (
            <button
              key={option}
              type="button"
              aria-pressed={on}
              onClick={() => toggle(option)}
              className={cx(
                'inline-flex h-10 items-center gap-2 rounded-full border px-4 text-[14px] transition-[background-color,border-color,color] duration-200 ease-hb',
                on
                  ? 'border-hb-ink bg-hb-ink text-hb-on-ink'
                  : 'border-hb-line-strong text-hb-ink hover:border-hb-ink',
              )}
            >
              {on ? <Check className="size-3.5" /> : null}
              {option}
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}

/* ── Copyable swatch value ────────────────────────────────────────── */

export function CopyValue({ value, className }: { value: string; className?: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value)
          setCopied(true)
          window.setTimeout(() => setCopied(false), 1400)
        } catch {}
      }}
      className={cx(
        'group inline-flex items-center gap-1.5 hb-data text-hb-ink transition-colors hover:text-hb-signal',
        className,
      )}
      aria-label={`Copy ${value}`}
    >
      {value}
      {copied ? (
        <Check className="size-3" />
      ) : (
        <Copy className="size-3 opacity-0 transition-opacity group-hover:opacity-100" />
      )}
    </button>
  )
}
