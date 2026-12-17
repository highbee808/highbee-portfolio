import { Plus_Jakarta_Sans } from 'next/font/google'
import { Building2, Check, Home, MessageSquare, Receipt, User, Wrench } from 'lucide-react'
import { cx } from './primitives'

/*
 * Illustrative RentRight screens, rebuilt in code so they stay sharp at
 * any size and follow the page theme. Sample data matches the examples
 * on rentright.live (Palm Court, Flat 2A).
 */

const jakarta = Plus_Jakarta_Sans({
  variable: '--font-rr',
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
})

function StatusBar() {
  return (
    <div className="flex items-center justify-between px-[1.9em] pt-[1.05em] text-[0.95em] font-semibold">
      <span>9:41</span>
      <span aria-hidden className="flex items-end gap-[0.18em]">
        {[0.35, 0.5, 0.65, 0.8].map((h) => (
          <span key={h} className="w-[0.22em] rounded-[1px] bg-current" style={{ height: `${h}em` }} />
        ))}
        <span className="ml-[0.4em] h-[0.8em] w-[1.6em] rounded-[0.25em] border border-current p-[1px]">
          <span className="block h-full w-[70%] rounded-[1px] bg-current" />
        </span>
      </span>
    </div>
  )
}

/** The unit record: rent, receipts and a repair, as landlord sees it. */
export function RentRecordScreen({ adaptive = true }: { adaptive?: boolean }) {
  const steps = [
    { label: 'Reported', done: true },
    { label: 'Seen', done: true },
    { label: 'In progress', done: false, current: true },
    { label: 'Resolved', done: false },
  ]

  return (
    <div className={cx(jakarta.variable, 'rr', adaptive && 'rr-adaptive', 'absolute inset-0 flex flex-col')}>
      <StatusBar />

      <div className="flex-1 overflow-hidden px-[1.35em] pt-[2.1em]">
        <p className="text-[0.85em] font-semibold text-[var(--rr-muted)]">Palm Court</p>
        <div className="mt-[0.2em] flex items-center justify-between">
          <h3 className="text-[2em] font-extrabold tracking-[-0.03em]">Flat 2A</h3>
          <span className="rounded-full bg-[var(--rr-green-soft)] px-[0.75em] py-[0.3em] text-[0.78em] font-bold text-[var(--rr-green)]">
            Occupied
          </span>
        </div>

        {/* Rent */}
        <div className="mt-[1.1em] rounded-[1.1em] border border-[var(--rr-line)] bg-[var(--rr-card)] p-[1.1em]">
          <p className="text-[0.8em] font-semibold text-[var(--rr-muted)]">Rent · Oct 2026 – Sep 2027</p>
          <p className="mt-[0.35em] text-[1.85em] font-extrabold tracking-[-0.03em]">₦1,800,000</p>
          <div className="mt-[0.7em] flex items-center justify-between text-[0.8em] font-semibold">
            <span className="flex items-center gap-[0.4em] text-[var(--rr-green)]">
              <span className="flex size-[1.2em] items-center justify-center rounded-full bg-[var(--rr-green)] text-[var(--rr-on-green)]">
                <Check className="size-[0.8em]" strokeWidth={3} />
              </span>
              Paid 07 Oct
            </span>
            <span className="text-[var(--rr-muted)]">Next due Oct 2027</span>
          </div>
        </div>

        {/* Receipts */}
        <div className="mt-[1.1em] flex items-center justify-between">
          <p className="text-[0.95em] font-bold">Receipts</p>
          <p className="text-[0.8em] font-semibold text-[var(--rr-green)]">See all</p>
        </div>
        <div className="mt-[0.5em] divide-y divide-[var(--rr-line)] rounded-[1.1em] border border-[var(--rr-line)] bg-[var(--rr-card)]">
          {[
            { ref: 'Ref 4471', date: '07 Oct 2026' },
            { ref: 'Ref 3982', date: '04 Oct 2025' },
          ].map((r) => (
            <div key={r.ref} className="flex items-center gap-[0.75em] px-[1em] py-[0.8em]">
              <span className="flex size-[2.2em] items-center justify-center rounded-[0.6em] bg-[var(--rr-green-soft)] text-[var(--rr-green)]">
                <Receipt className="size-[1.1em]" />
              </span>
              <span className="flex-1">
                <span className="block text-[0.85em] font-bold">₦1,800,000</span>
                <span className="block text-[0.72em] font-medium text-[var(--rr-muted)]">
                  {r.ref} · {r.date}
                </span>
              </span>
              <span className="text-[0.72em] font-bold text-[var(--rr-green)]">Confirmed</span>
            </div>
          ))}
        </div>

        {/* Repair */}
        <div className="mt-[1.1em] rounded-[1.1em] border border-[var(--rr-line)] bg-[var(--rr-card)] p-[1em]">
          <div className="flex items-center gap-[0.6em]">
            <Wrench className="size-[1.1em] text-[var(--rr-muted)]" />
            <p className="text-[0.85em] font-bold">Roof leaking over the living room</p>
          </div>
          <div className="mt-[0.85em] grid grid-cols-4 gap-[0.3em]">
            {steps.map((s) => (
              <div key={s.label} className="flex flex-col gap-[0.35em]">
                <span
                  className={cx(
                    'h-[0.28em] rounded-full',
                    s.done || s.current ? 'bg-[var(--rr-green)]' : 'bg-[var(--rr-line)]',
                    s.current && 'opacity-60',
                  )}
                />
                <span
                  className={cx(
                    'text-[0.62em] font-semibold',
                    s.current ? 'text-[var(--rr-ink)]' : 'text-[var(--rr-muted)]',
                  )}
                >
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tab bar */}
      <div className="grid grid-cols-5 border-t border-[var(--rr-line)] bg-[var(--rr-card)] px-[0.6em] pb-[1.6em] pt-[0.6em]">
        {[
          { Icon: Home, label: 'Home', on: false },
          { Icon: Building2, label: 'Units', on: true },
          { Icon: Receipt, label: 'Rent', on: false },
          { Icon: MessageSquare, label: 'Messages', on: false },
          { Icon: User, label: 'Me', on: false },
        ].map(({ Icon, label, on }) => (
          <span
            key={label}
            className={cx(
              'flex flex-col items-center gap-[0.25em] text-[0.62em] font-semibold',
              on ? 'text-[var(--rr-green)]' : 'text-[var(--rr-muted)]',
            )}
          >
            <Icon className="size-[1.9em]" strokeWidth={on ? 2.4 : 1.8} />
            {label}
          </span>
        ))}
      </div>
    </div>
  )
}

/** The receipt both landlord and tenant open: RentRight's core proof. */
export function ReceiptScreen({ adaptive = true }: { adaptive?: boolean }) {
  const rows = [
    ['Paid by', 'Tolu Adeyemi'],
    ['Received by', 'Mrs N. Okafor'],
    ['Method', 'Transfer · ref 4471'],
    ['Date', '07 Oct 2026'],
    ['Period', 'Oct 2026 – Sep 2027'],
  ]
  return (
    <div className={cx(jakarta.variable, 'rr', adaptive && 'rr-adaptive', 'absolute inset-0 flex flex-col')}>
      <StatusBar />
      <div className="flex flex-1 flex-col px-[1.35em] pt-[2.1em]">
        <p className="text-[0.85em] font-semibold text-[var(--rr-muted)]">Flat 2A · Palm Court</p>
        <h3 className="mt-[0.2em] text-[2em] font-extrabold tracking-[-0.03em]">Receipt</h3>

        <div className="mt-[1.1em] flex flex-1 flex-col rounded-[1.1em] border border-[var(--rr-line)] bg-[var(--rr-card)] p-[1.2em]">
          <div className="flex items-center justify-between">
            <span className="flex size-[2.6em] items-center justify-center rounded-full bg-[var(--rr-green-soft)] text-[var(--rr-green)]">
              <Check className="size-[1.3em]" strokeWidth={3} />
            </span>
            <span className="rounded-[0.4em] border-[1.5px] border-[var(--rr-green)] px-[0.55em] py-[0.2em] text-[0.7em] font-extrabold tracking-[0.08em] text-[var(--rr-green)]">
              CONFIRMED
            </span>
          </div>
          <p className="mt-[1em] text-[0.8em] font-semibold text-[var(--rr-muted)]">Amount paid</p>
          <p className="text-[2.1em] font-extrabold tracking-[-0.03em]">₦1,800,000</p>

          <div className="mt-[0.9em] divide-y divide-dashed divide-[var(--rr-line)] border-t border-dashed border-[var(--rr-line)]">
            {rows.map(([k, v]) => (
              <div key={k} className="flex items-center justify-between py-[0.62em] text-[0.78em]">
                <span className="font-medium text-[var(--rr-muted)]">{k}</span>
                <span className="font-bold">{v}</span>
              </div>
            ))}
          </div>

          <p className="mt-auto pt-[0.8em] text-center text-[0.68em] font-medium text-[var(--rr-muted)]">
            Landlord and tenant can both open this receipt
          </p>
        </div>

        <div className="mb-[2.4em] mt-[1em] grid grid-cols-2 gap-[0.6em]">
          <span className="rounded-full bg-[var(--rr-green)] py-[0.85em] text-center text-[0.85em] font-bold text-[var(--rr-on-green)]">
            Share
          </span>
          <span className="rounded-full border border-[var(--rr-line)] bg-[var(--rr-card)] py-[0.85em] text-center text-[0.85em] font-bold">
            Download PDF
          </span>
        </div>
      </div>
    </div>
  )
}

/** rentright.live hero, rebuilt for the browser frame. The website is light-only. */
export function RentRightWebHero() {
  return (
    <div className={cx(jakarta.variable, 'rr')} style={{ background: 'linear-gradient(180deg,#cfe2f3 0%,#e7f0f8 45%,#fafaf8 100%)' }}>
      <div className="flex items-center justify-between px-[3em] py-[1.8em]">
        <span className="flex items-center gap-[0.6em] text-[1.25em] font-extrabold tracking-[-0.02em]">
          <span className="flex size-[1.7em] items-center justify-center rounded-[0.45em] bg-[var(--rr-green-soft)] text-[var(--rr-green)]">
            <Building2 className="size-[1em]" />
          </span>
          RentRight
        </span>
        <span className="hidden items-center gap-[2em] text-[0.95em] font-semibold text-[#344454] md:flex">
          <span>Property managers</span>
          <span>Tenants</span>
          <span>Shortlets</span>
        </span>
        <span className="rounded-full bg-[var(--rr-green)] px-[1.2em] py-[0.6em] text-[0.95em] font-bold text-white">
          Get started
        </span>
      </div>
      <div className="flex flex-col items-center px-[3em] pb-[4.5em] pt-[2.4em] text-center">
        <p className="text-[1em] font-bold text-[var(--rr-green)]">For Nigerian landlords, property managers and their tenants</p>
        <h3 className="mt-[0.5em] text-[4.4em] font-extrabold leading-[1.02] tracking-[-0.045em]">
          Know where every
          <br />
          unit stands.
        </h3>
        <p className="mt-[0.9em] max-w-[34em] text-[1.15em] font-medium leading-[1.5] text-[#344454]">
          RentRight keeps one shared record for each unit: rent records, receipts, messages and maintenance.
        </p>
        <div className="mt-[1.8em] flex gap-[0.8em]">
          <span className="rounded-full bg-[var(--rr-green)] px-[1.8em] py-[0.95em] text-[1em] font-bold text-white">
            Start free as a landlord
          </span>
          <span className="rounded-full bg-white px-[1.8em] py-[0.95em] text-[1em] font-bold">Join with an invite code</span>
        </div>
      </div>
    </div>
  )
}
