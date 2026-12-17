import type { CSSProperties, ReactNode } from 'react'
import { Lock } from 'lucide-react'
import { cx } from './primitives'

/**
 * iPhone-style frame. Bezel and corners scale with the frame width
 * (container query units). Pass `island={false}` when the screenshot
 * already shows the Dynamic Island.
 */
export function Phone({
  children,
  width = 300,
  island = true,
  className,
  style,
}: {
  children: ReactNode
  width?: number
  island?: boolean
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
          style={{ borderRadius: '13cqw', aspectRatio: '9 / 19.5' }}
        >
          {children}
          {island && <PhoneIsland />}
        </div>
      </div>
    </div>
  )
}

/**
 * The Dynamic Island, placed as in a real iPhone screenshot. Phone draws it;
 * use it directly only to draw it over one shot of a light/dark pair.
 */
export function PhoneIsland({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cx('absolute left-1/2 -translate-x-1/2 rounded-full bg-black', className)}
      style={{ top: '1.5%', width: '28.5%', height: '3.8%' }}
    />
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
      {children}
    </div>
  )
}
