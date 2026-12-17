import type { Screen } from './rentright'

/*
 * The studio's open-source tools, shown as they really are: screenshots of
 * the live sites, captured at 1440px wide. LaunchKit is dark only; the
 * Upvotely board is a light/dark pair that follows the site theme.
 * Files live in public/work/launchkit and public/work/upvotely.
 */

export const LAUNCHKIT_SCREENS = {
  home: {
    src: '/work/launchkit/home.png',
    width: 2400,
    height: 1500,
    alt: 'LaunchKit home page: “Legal docs that don’t kill the vibe.”, free to use with no signup, above a privacy policy being written in Markdown.',
  },
  documents: {
    src: '/work/launchkit/documents.png',
    width: 1600,
    height: 1000,
    alt: 'LaunchKit Document Hub: 31 documents filtered by category, starting with privacy policy, terms of service, disclaimer, DMCA and cookie policies.',
  },
} satisfies Record<string, Screen>

export const UPVOTELY_SCREENS = {
  board: {
    src: '/work/upvotely/board.png',
    dark: '/work/upvotely/board-dark.png',
    width: 1600,
    height: 1000,
    alt: 'Upvotely demo board: ten feature requests with vote counts and a status each, such as dark mode support in progress with 156 votes.',
  },
} satisfies Record<string, Screen>
