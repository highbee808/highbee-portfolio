import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/seo'

const routes = [
  { path: '/', priority: 1, changeFrequency: 'weekly' },
  { path: '/projects', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/projects/rentright', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/projects/taskrite', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/projects/cosign', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/projects/launchkit', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/projects/upvotely', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/resume', priority: 0.6, changeFrequency: 'monthly' },
] as const

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return routes.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }))
}
