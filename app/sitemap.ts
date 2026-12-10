import type { MetadataRoute } from 'next'
import { SITE_URL } from './metadata'

const routes: { path: string; priority: number }[] = [
  { path: '', priority: 1 },
  { path: '/services', priority: 0.9 },
  { path: '/about', priority: 0.8 },
  { path: '/contact', priority: 0.8 },
  { path: '/testimonials', priority: 0.6 }
]

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  return routes.map(({ path, priority }) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency: 'monthly',
    priority
  }))
}
