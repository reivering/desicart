import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // WebP only: encoding AVIF took about four seconds for the first visitor to see each photo.
  images: { formats: ['image/webp'], qualities: [75], minimumCacheTTL: 60 * 60 * 24 * 30 },
  poweredByHeader: false,
  agentRules: false,
  headers: async () => [
    {
      source: '/:path*',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      ],
    },
  ],
  redirects: async () => [
    { source: '/services/event-planning', destination: '/services/events-and-stay#event', permanent: false },
    { source: '/services/stay-in-pakistan', destination: '/services/events-and-stay#stay', permanent: false },
  ],
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
