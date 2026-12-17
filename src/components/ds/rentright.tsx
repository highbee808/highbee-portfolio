import Image from 'next/image'
import { Browser, Phone, PhoneIsland } from './frames'
import { cx } from './primitives'

/*
 * RentRight, shown as it really is: screenshots of the live web app
 * (rentright.live, captured at 1440px wide from the demo accounts) and
 * of the iOS app, plus RentRight's own mark and App Store icon.
 * Where the product has a dark mode, a screen carries both shots and the
 * pair follows the site theme. rentright.live shows receipts in light only.
 * Files live in public/work/rentright.
 */

const DIR = '/work/rentright'

export type Screen = {
  src: string
  width: number
  height: number
  alt: string
  /** Same screen in the app's dark mode; the pair then follows the page theme. */
  dark?: string
  /** The light iPhone shot already includes the Dynamic Island. */
  island?: boolean
  /** The dark iPhone shot already includes the Dynamic Island. */
  darkIsland?: boolean
}

export const RENTRIGHT_WEB = {
  tenantHome: {
    src: `${DIR}/web-tenant-home-light.png`,
    dark: `${DIR}/web-tenant-home-dark.png`,
    width: 2400,
    height: 1416,
    alt: 'RentRight web app, tenant view: rent of ₦890,000 a year for Flat B, Palm Heights, next due 1 January 2027, with recent receipts and the landlord’s details.',
  },
  tenantPayments: {
    src: `${DIR}/web-tenant-payments.png`,
    dark: `${DIR}/web-tenant-payments-dark.png`,
    width: 2400,
    height: 1500,
    alt: 'RentRight web app: a tenant’s payments and receipts, two confirmed records totalling ₦965,000.',
  },
  tenantMaintenance: {
    src: `${DIR}/web-tenant-maintenance.png`,
    dark: `${DIR}/web-tenant-maintenance-dark.png`,
    width: 2400,
    height: 1500,
    alt: 'RentRight web app: a tenant’s repair request for a leaking kitchen sink, tracked from sent to resolved.',
  },
  overview: {
    src: `${DIR}/web-overview.png`,
    dark: `${DIR}/web-overview-dark.png`,
    width: 2400,
    height: 1500,
    alt: 'RentRight web app, landlord overview: rent recorded, the portfolio at a glance and recent activity.',
  },
  properties: {
    src: `${DIR}/web-properties.png`,
    dark: `${DIR}/web-properties-dark.png`,
    width: 2400,
    height: 1500,
    alt: 'RentRight web app: a landlord’s properties, with occupancy for each.',
  },
  records: {
    src: `${DIR}/web-records.png`,
    dark: `${DIR}/web-records-dark.png`,
    width: 2400,
    height: 1500,
    alt: 'RentRight web app: rent records for Palm Heights, two confirmed payments totalling ₦965,000.',
  },
  maintenance: {
    src: `${DIR}/web-maintenance.png`,
    dark: `${DIR}/web-maintenance-dark.png`,
    width: 2400,
    height: 1500,
    alt: 'RentRight web app: maintenance requests across a landlord’s properties.',
  },
  receipt: {
    src: `${DIR}/web-receipt.png`,
    width: 940,
    height: 2264,
    alt: 'A RentRight receipt for ₦900,000 rent on Flat B, Palm Heights, with its reference number.',
  },
} satisfies Record<string, Screen>

export const RENTRIGHT_APP = {
  home: {
    src: `${DIR}/app-home-light.png`,
    dark: `${DIR}/app-home-dark.png`,
    width: 1320,
    height: 2868,
    island: true,
    alt: 'RentRight iPhone app, landlord home: rent recorded this month and the portfolio today.',
  },
  unit: {
    src: `${DIR}/app-unit.png`,
    dark: `${DIR}/app-unit-dark.png`,
    width: 1320,
    height: 2868,
    island: true,
    alt: 'RentRight iPhone app: one unit’s record, with rent, tenant, tenancy period and agreement.',
  },
  units: {
    src: `${DIR}/app-units.png`,
    dark: `${DIR}/app-units-dark.png`,
    width: 1320,
    height: 2868,
    island: true,
    alt: 'RentRight iPhone app: a property’s units, with who lives in each and an invite for the empty ones.',
  },
  maintenance: {
    src: `${DIR}/app-maintenance.png`,
    dark: `${DIR}/app-maintenance-dark.png`,
    width: 1320,
    height: 2868,
    island: true,
    alt: 'RentRight iPhone app: maintenance requests a landlord can accept or decline.',
  },
  shortlets: {
    src: `${DIR}/app-shortlets.png`,
    width: 1320,
    height: 2868,
    island: true,
    alt: 'RentRight iPhone app: today’s shortlet arrivals, departures and actions.',
  },
  signIn: {
    src: `${DIR}/app-sign-in.png`,
    width: 1206,
    height: 2622,
    alt: 'RentRight iPhone app sign-in, with Apple, Google and email.',
  },
} satisfies Record<string, Screen>

/* ── Screens ──────────────────────────────────────────────────────── */

/**
 * A screenshot at its natural ratio, or, with `cover`, filling its box from
 * the top. A light/dark pair follows the theme.
 */
export function Screenshot({
  screen,
  sizes,
  preload = false,
  cover = false,
}: {
  screen: Screen
  sizes: string
  preload?: boolean
  cover?: boolean
}) {
  const shared = { width: screen.width, height: screen.height, sizes, preload }
  const fit = cover ? 'h-full w-full object-cover object-top' : 'h-auto w-full'
  if (!screen.dark) {
    return <Image {...shared} src={screen.src} alt={screen.alt} className={cx('block', fit)} />
  }
  return (
    <>
      <Image {...shared} src={screen.src} alt={screen.alt} className={cx('hb-when-light', fit)} />
      <Image {...shared} src={screen.dark} alt={screen.alt} className={cx('hb-when-dark', fit)} />
    </>
  )
}

/** A web app screen in the browser frame. */
export function WebScreen({
  screen,
  url = 'rentright.live',
  sizes = '(min-width: 1024px) 50vw, 100vw',
  preload,
  className,
}: {
  screen: Screen
  url?: string
  sizes?: string
  preload?: boolean
  className?: string
}) {
  return (
    <Browser url={url} className={className}>
      <Screenshot screen={screen} sizes={sizes} preload={preload} />
    </Browser>
  )
}

/**
 * An iPhone screen in the phone frame. A light/dark pair follows the theme,
 * and the frame draws the Dynamic Island over whichever shot lacks one.
 */
export function AppScreen({
  screen,
  width = 280,
  preload,
  className,
}: {
  screen: Screen
  width?: number
  preload?: boolean
  className?: string
}) {
  const shared = { fill: true, sizes: `${width}px`, preload }
  if (!screen.dark) {
    return (
      <Phone width={width} island={!screen.island} className={className}>
        <Image {...shared} src={screen.src} alt={screen.alt} className="object-cover object-top" />
      </Phone>
    )
  }
  return (
    <Phone width={width} island={false} className={className}>
      <Image {...shared} src={screen.src} alt={screen.alt} className="hb-when-light object-cover object-top" />
      <Image {...shared} src={screen.dark} alt={screen.alt} className="hb-when-dark object-cover object-top" />
      {!screen.island && <PhoneIsland className="hb-when-light" />}
      {!screen.darkIsland && <PhoneIsland className="hb-when-dark" />}
    </Phone>
  )
}

/* ── Brand ────────────────────────────────────────────────────────── */

/** RentRight's own mark, drawn in the current text colour as rentright.live does. */
export function RentRightMark({ className }: { className?: string }) {
  const mask = `url(${DIR}/rentright-mark.svg) center / contain no-repeat`
  return (
    <span
      aria-hidden
      className={cx('inline-block aspect-[4821/4621] bg-current', className)}
      style={{ WebkitMask: mask, mask }}
    />
  )
}

/** The RentRight App Store icon. */
export function RentRightAppIcon({ size = 56, className }: { size?: number; className?: string }) {
  return (
    <Image
      src={`${DIR}/rentright-app-icon.svg`}
      alt="RentRight app icon"
      width={size}
      height={size}
      className={cx('shrink-0 rounded-[22.5%] shadow-[0_0_0_1px_var(--hb-line)]', className)}
    />
  )
}
