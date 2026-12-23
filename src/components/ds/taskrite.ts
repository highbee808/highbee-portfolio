import type { Screen } from './rentright'

/*
 * TaskRite as it really is: captures of trytaskrite.com in its own light and
 * dark themes, so each pair follows the site theme. `workspace` is the
 * walkthrough on TaskRite's home page, not a signed-in account.
 * Files live in public/work/taskrite.
 */

export const TASKRITE_URL = 'https://trytaskrite.com'

export const TASKRITE_SCREENS = {
  home: {
    src: '/work/taskrite/home.png',
    dark: '/work/taskrite/home-dark.png',
    width: 2400,
    height: 1500,
    alt: 'TaskRite home page: “The AI Task Manager That Breaks Down Your Tasks”, above a workspace with a task, its subtasks and help mode.',
  },
  workspace: {
    src: '/work/taskrite/workspace.png',
    dark: '/work/taskrite/workspace-dark.png',
    width: 2148,
    height: 1180,
    alt: 'TaskRite workspace: the task “Ship client website redesign” split into four subtasks with time estimates, beside a help mode chat about handling scope creep.',
  },
} satisfies Record<string, Screen>
