import type { MetadataRoute } from 'next'
import { getServices } from '@/lib/data'

export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const site = process.env.SITE_URL || 'http://localhost:3000'
  const services = await getServices()
  return [
    ...['', '/services', '/request', '/about', '/reviews', '/policies'].map((p) => ({ url: site + p })),
    ...services.map((s) => ({ url: `${site}/services/${s.slug}`, lastModified: s.updatedAt })),
  ]
}
