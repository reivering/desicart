import type { MetadataRoute } from 'next'

export const dynamic = 'force-dynamic'

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', disallow: ['/admin', '/api/'], allow: ['/', '/api/media/file/'] }, sitemap: `${process.env.SITE_URL || 'http://localhost:3000'}/sitemap.xml` }
}
