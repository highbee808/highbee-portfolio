import Link from 'next/link'
import { Fragment, type ReactNode } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'

export function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ')
}

/* ── Signal ─────────────────────────────────────────────────────────── */

/** The Highbee red dot. The only accent in the system. */
export function Dot({ pulse = false, className }: { pulse?: boolean; className?: string }) {
  return <span aria-hidden className={cx('hb-dot', pulse && 'hb-dot-pulse', className)} />
}

/** Headlines end on the signal: <h2>Selected work<Period /></h2> */
export function Period() {
  return <span className="hb-period">.</span>
}

/* ── Brand ──────────────────────────────────────────────────────────── */

const wordmarkSizes = {
  sm: 'text-[17px]',
  md: 'text-[22px]',
  lg: 'text-[44px]',
  xl: 'text-[clamp(56px,10vw,120px)]',
} as const

export function Wordmark({
  size = 'md',
  className,
}: {
  size?: keyof typeof wordmarkSizes
  className?: string
}) {
  return (
    <span
      className={cx(
        'inline-flex items-baseline font-hb font-semibold tracking-[-0.045em] leading-none text-hb-ink select-none',
        wordmarkSizes[size],
        className,
      )}
      aria-label="Highbee"
    >
      Highbee
      <span aria-hidden className="ml-[0.06em] inline-block size-[0.24em] rounded-full bg-hb-signal" />
    </span>
  )
}

/** App-icon monogram: used for favicon, social avatar and app tiles. */
export function Monogram({ size = 64, className }: { size?: number; className?: string }) {
  return (
    <span
      aria-label="Highbee"
      className={cx(
        'relative inline-flex items-center justify-center bg-hb-ink text-hb-on-ink font-hb font-semibold tracking-[-0.06em]',
        className,
      )}
      style={{ width: size, height: size, borderRadius: size * 0.2237, fontSize: size * 0.5 }}
    >
      <span className="relative inline-flex items-baseline leading-none">
        H
        <span
          aria-hidden
          className="inline-block rounded-full bg-hb-signal"
          style={{ width: size * 0.11, height: size * 0.11, marginLeft: size * 0.02 }}
        />
      </span>
    </span>
  )
}

/* ── Buttons ────────────────────────────────────────────────────────── */

type ButtonVariant = 'primary' | 'secondary' | 'ghost'
type ButtonSize = 'sm' | 'md' | 'lg'

const sizeClass: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-[13px] gap-2.5',
  md: 'h-11 px-5 text-[14px] gap-3',
  lg: 'h-14 px-7 text-[15px] gap-3.5',
}

export function Button({
  children,
  href,
  variant = 'primary',
  size = 'md',
  external = false,
  className,
  type = 'button',
  disabled = false,
}: {
  children: ReactNode
  href?: string
  variant?: ButtonVariant
  size?: ButtonSize
  external?: boolean
  className?: string
  type?: 'button' | 'submit'
  disabled?: boolean
}) {
  const base =
    'inline-flex items-center justify-center whitespace-nowrap rounded-full font-hb font-medium tracking-[-0.01em] select-none'

  let classes: string
  let content: ReactNode

  if (variant === 'primary') {
    classes = cx(base, sizeClass[size], 'hb-btn-primary', className)
    content = (
      <>
        <span aria-hidden className="hb-btn-dot size-2 rounded-full" />
        <span className="hb-btn-label">{children}</span>
      </>
    )
  } else if (variant === 'secondary') {
    classes = cx(
      base,
      sizeClass[size],
      'border border-hb-line-strong text-hb-ink transition-[border-color,background-color] duration-200 ease-hb hover:border-hb-ink hover:bg-hb-surface',
      className,
    )
    content = (
      <>
        <span>{children}</span>
        {external ? <ArrowUpRight className="size-4 -mr-1" /> : null}
      </>
    )
  } else {
    classes = cx(
      'group inline-flex items-center gap-1.5 font-hb font-medium text-[14px] tracking-[-0.01em] text-hb-ink',
      className,
    )
    const Arrow = external ? ArrowUpRight : ArrowRight
    content = (
      <>
        <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-300 ease-hb group-hover:bg-[length:100%_1px]">
          {children}
        </span>
        <Arrow className="size-4 transition-transform duration-300 ease-hb group-hover:translate-x-0.5 group-hover:-translate-y-px" />
      </>
    )
  }

  if (href) {
    if (external) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
          {content}
        </a>
      )
    }
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    )
  }

  return (
    <button type={type} disabled={disabled} className={cx(classes, 'disabled:cursor-wait disabled:opacity-60')}>
      {content}
    </button>
  )
}

/* ── Status pill ────────────────────────────────────────────────────── */

export function Status({
  children,
  tone = 'neutral',
  className,
}: {
  children: ReactNode
  tone?: 'live' | 'progress' | 'neutral'
  className?: string
}) {
  return (
    <span
      className={cx(
        'inline-flex h-7 items-center gap-2 rounded-full border border-hb-line px-3 font-hb-mono text-[11px] font-medium uppercase tracking-[0.06em] text-hb-ink',
        className,
      )}
    >
      {tone === 'live' ? <Dot pulse className="!size-1.5" /> : null}
      {tone === 'progress' ? (
        <span aria-hidden className="size-1.5 rounded-full border border-hb-ink-2" />
      ) : null}
      {children}
    </span>
  )
}

/* ── Section scaffolding ────────────────────────────────────────────── */

export function SectionLabel({ index, children }: { index?: string; children: ReactNode }) {
  return (
    <div className="flex items-center gap-3 hb-label">
      {index ? <span className="text-hb-ink">{index}</span> : <Dot className="!size-1.5" />}
      <span aria-hidden className="h-px w-8 bg-hb-line-strong" />
      <span>{children}</span>
    </div>
  )
}

export function SectionHeader({
  index,
  label,
  title,
  lead,
  className,
}: {
  index?: string
  label: string
  title: ReactNode
  lead?: ReactNode
  className?: string
}) {
  return (
    <header className={cx('grid gap-8 lg:grid-cols-12 lg:gap-6', className)}>
      <div className="lg:col-span-3 lg:pt-3">
        <SectionLabel index={index}>{label}</SectionLabel>
      </div>
      <div className="lg:col-span-9">
        <h2 className="hb-display-2 max-w-[16ch]">{title}</h2>
        {lead ? <p className="hb-lead mt-6 max-w-[52ch]">{lead}</p> : null}
      </div>
    </header>
  )
}

/* ── Surfaces ───────────────────────────────────────────────────────── */

export function Card({
  children,
  className,
  interactive = false,
  as: Tag = 'div',
}: {
  children: ReactNode
  className?: string
  interactive?: boolean
  as?: 'div' | 'article' | 'li'
}) {
  return (
    <Tag
      className={cx(
        'relative rounded-hb-lg border border-hb-line bg-hb-surface shadow-[var(--hb-shadow-md),var(--hb-highlight)]',
        interactive &&
          'transition-[transform,border-color,box-shadow] duration-300 ease-hb hover:-translate-y-0.5 hover:border-hb-line-strong hover:shadow-[var(--hb-shadow-lg),var(--hb-highlight)]',
        className,
      )}
    >
      {children}
    </Tag>
  )
}

/** Lets an address wrap after a slash rather than mid-word. */
function breakAfterSlashes(value: ReactNode) {
  if (typeof value !== 'string') return value
  const parts = value.split('/')
  return parts.map((part, i) => (
    <Fragment key={i}>
      {part}
      {i < parts.length - 1 && (
        <>
          /<wbr />
        </>
      )}
    </Fragment>
  ))
}

/** Facts as a ledger: label on the left, the record on the right. */
export function Ledger({
  rows,
  className,
}: {
  rows: Array<{ label: string; value: ReactNode; href?: string }>
  className?: string
}) {
  return (
    <dl className={cx('divide-y divide-hb-line border-y border-hb-line', className)}>
      {rows.map((row) => (
        <div key={row.label} className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 py-3.5">
          <dt className="hb-label self-center">{row.label}</dt>
          <dd className="hb-data text-hb-ink min-w-0 [overflow-wrap:anywhere]">
            {row.href ? (
              <a
                href={row.href}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-hb-line-strong underline-offset-4 transition-colors hover:decoration-hb-signal"
              >
                {breakAfterSlashes(row.value)}
                <ArrowUpRight className="ml-1 inline-block size-3.5 align-[-0.15em]" />
              </a>
            ) : (
              row.value
            )}
          </dd>
        </div>
      ))}
    </dl>
  )
}

export function Stat({ value, label, className }: { value: ReactNode; label: string; className?: string }) {
  return (
    <div className={cx('flex flex-col gap-2', className)}>
      <span className="hb-h1 tabular-nums">{value}</span>
      <span className="hb-label">{label}</span>
    </div>
  )
}

/* ── Form fields ────────────────────────────────────────────────────── */

const fieldBase =
  'w-full rounded-hb-sm border border-hb-line bg-hb-muted px-4 font-hb text-[15px] text-hb-ink placeholder:text-hb-ink-3 outline-none transition-[border-color,background-color,box-shadow] duration-200 ease-hb hover:border-hb-line-strong focus:border-hb-ink focus:bg-hb-surface focus:shadow-[0_0_0_4px_var(--hb-signal-soft)]'

export function Field({
  label,
  hint,
  id,
  multiline = false,
  placeholder,
  error,
  name,
  type = 'text',
  required = false,
  autoComplete,
  maxLength,
}: {
  label: string
  hint?: string
  id: string
  multiline?: boolean
  placeholder?: string
  error?: string
  name?: string
  type?: 'text' | 'email' | 'tel' | 'url'
  required?: boolean
  autoComplete?: string
  maxLength?: number
}) {
  const note = error || hint ? `${id}-note` : undefined
  const shared = {
    id,
    name,
    placeholder,
    required,
    maxLength,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': note,
  }
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-[13px] font-medium text-hb-ink">
        {label}
      </label>
      {multiline ? (
        <textarea {...shared} rows={4} className={cx(fieldBase, 'resize-none py-3', error && '!border-hb-signal')} />
      ) : (
        <input
          {...shared}
          type={type}
          autoComplete={autoComplete}
          className={cx(fieldBase, 'h-12', error && '!border-hb-signal')}
        />
      )}
      {error ? (
        <span id={note} className="flex items-center gap-2 text-[13px] text-hb-ink">
          <Dot className="!size-1.5" />
          {error}
        </span>
      ) : hint ? (
        <span id={note} className="text-[13px] text-hb-ink-2">
          {hint}
        </span>
      ) : null}
    </div>
  )
}
