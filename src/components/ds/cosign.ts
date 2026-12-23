import type { Screen } from './rentright'

/*
 * CoSign as it really is: captures of its public home page in its own light
 * and dark themes, so the pair follows the site theme. Screens from inside
 * the app need a signed-in account with sample members, so none are here yet.
 * Files live in public/work/cosign.
 */

export const COSIGN_URL = 'https://icosigned.vercel.app'
export const COSIGN_EXTENSION_URL =
  'https://chromewebstore.google.com/detail/cosign-verify/maogbfediofhmpmoahpiboiallgolidp'

export const COSIGN_SCREENS = {
  home: {
    src: '/work/cosign/home.png',
    dark: '/work/cosign/home-dark.png',
    width: 2400,
    height: 1500,
    alt: 'CoSign home page: the CoSign logo above the headline “Show up for each other.” and a Join Beta button.',
  },
} satisfies Record<string, Screen>
