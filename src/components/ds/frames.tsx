import type { CSSProperties, ReactNode } from 'react'
import { Lock } from 'lucide-react'
import { cx } from './primitives'

/**
 * iPhone-style frame. Everything inside scales with the frame width
 * (container query units), so screens can be authored in `em`.
 */
export function Phone({
  children,
  width = 300,
  className,
  style,
}: {
  children: ReactNode
  width?: number
  className?: string
  style?: CSSProperties
}) {
  return (
    <div
      className={cx('relative w-full shrink-0', className)}
      style={{ maxWidth: width, containerType: 'inline-size', ...style }}
    >
      <div
        className="relative"
        style={{
          padding: '3.4cqw',
          borderRadius: '16.5cqw',
          background: 'var(--hb-device-bezel)',
          boxShadow:
            '0 0 0 1px var(--hb-device-edge), inset 0 0 0 1.5px rgba(255,255,255,0.06), var(--hb-shadow-lg)',
        }}
      >
        <div
          className="relative overflow-hidden"
          style={{ borderRadius: '13cqw', aspectRatio: '9 / 19.5', fontSize: '4cqw' }}
        >
          {children}
          {/* Dynamic Island */}
          <div
            aria-hidden
            className="absolute left-1/2 -translate-x-1/2 rounded-full bg-black"
            style={{ top: '2.6%', width: '31%', height: '3.9%' }}
          />
        </div>
      </div>
    </div>
  )
}

/** Minimal browser window. Monochrome chrome so product colours stand out. */
export function Browser({
  url,
  children,
  className,
}: {
  url: string
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={cx(
        'overflow-hidden rounded-hb-md border border-hb-line bg-hb-surface shadow-[var(--hb-shadow-lg),var(--hb-highlight)]',
        className,
      )}
      style={{ containerType: 'inline-size' }}
    >
      <div className="flex h-10 items-center gap-3 border-b border-hb-line px-4">
        <div aria-hidden className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-hb-line-strong" />
          <span className="size-2.5 rounded-full bg-hb-line-strong" />
          <span className="size-2.5 rounded-full bg-hb-line-strong" />
        </div>
        <div className="mx-auto flex h-6 min-w-0 items-center gap-1.5 rounded-full bg-hb-muted px-3 font-hb-mono text-[11px] text-hb-ink-2">
          <Lock className="size-3 shrink-0" />
          <span className="truncate">{url}</span>
        </div>
        <span aria-hidden className="w-[42px]" />
      </div>
      <div style={{ fontSize: '1.6cqw' }}>{children}</div>
    </div>
  )
}
