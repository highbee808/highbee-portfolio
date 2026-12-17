import { cx } from './primitives'

export type Milestone = {
  when: string
  title: string
  detail: string
  state: 'done' | 'live' | 'next'
}

/**
 * Journey rail: a business told as milestones on one line.
 * Done = ink, live = signal (pulsing), next = hollow.
 * Horizontal from md up, vertical on phones.
 */
export function JourneyRail({ milestones, className }: { milestones: Milestone[]; className?: string }) {
  return (
    <ol
      className={cx(
        'relative grid gap-8 md:gap-6',
        'md:[grid-template-columns:repeat(var(--n),minmax(0,1fr))]',
        className,
      )}
      style={{ ['--n' as string]: milestones.length }}
    >
      {/* the rail */}
      <span aria-hidden className="absolute left-[5px] top-2 bottom-2 w-px bg-hb-line-strong md:left-0 md:right-0 md:top-[5px] md:bottom-auto md:h-px md:w-auto" />
      {milestones.map((m, i) => (
        <li
          key={m.title}
          className="hb-reveal relative pl-8 md:pl-0 md:pt-9"
          style={{ ['--hb-delay' as string]: `${i * 90}ms` }}
        >
          <span
            aria-hidden
            className={cx(
              'absolute left-0 top-1.5 size-[11px] rounded-full md:top-0',
              m.state === 'done' && 'bg-hb-ink',
              m.state === 'live' && 'hb-dot-pulse bg-hb-signal',
              m.state === 'next' && 'border border-hb-ink-2 bg-hb-canvas',
            )}
          />
          <p className="hb-label">{m.when}</p>
          <p className="mt-2 text-[17px] font-semibold tracking-[-0.02em] text-hb-ink">{m.title}</p>
          <p className="mt-1 hb-small">{m.detail}</p>
        </li>
      ))}
    </ol>
  )
}
