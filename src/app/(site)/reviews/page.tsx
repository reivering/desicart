import type { Metadata } from 'next'
import { PageEnd } from '@/components/PageEnd'
import { NoReviews, ReviewGrid } from '@/components/Reviews'
import { getReviews, getSettings } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Client reviews',
  description: 'Reviews from The DesiCart clients around the world, published with their permission.',
  alternates: { canonical: '/reviews' },
}

export default async function ReviewsPage() {
  const [reviews, settings] = await Promise.all([getReviews(), getSettings()])
  return (
    <>
      <section className="wrap pt-12 pb-20 lg:pt-20 lg:pb-28">
        <h1 className="h-display mb-8 max-w-3xl lg:mb-12">What our clients say</h1>
        {reviews.length ? <ReviewGrid reviews={reviews} /> : <NoReviews instagram={settings.instagram} />}
      </section>
      <PageEnd />
    </>
  )
}
