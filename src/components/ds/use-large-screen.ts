import { useSyncExternalStore } from 'react'

const LARGE = '(min-width: 1024px)'

/** True from Tailwind's lg up. The server renders the small-screen version. */
export function useLargeScreen() {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(LARGE)
      mq.addEventListener('change', onChange)
      return () => mq.removeEventListener('change', onChange)
    },
    () => window.matchMedia(LARGE).matches,
    () => false,
  )
}
