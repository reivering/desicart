import { FORMS } from '@/lib/forms'
import type { Testimonial } from '@/payload-types'
import Image from 'next/image'

/** Only real, approved reviews are ever shown. With none, the page points to Instagram instead. */
export function ReviewGrid({ reviews }: { reviews: Testimonial[] }) {
  return (
    <ul className="grid gap-x-1 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {reviews.map((r) => (
        <li key={r.id}>
          <figure>
            {typeof r.photo === 'object' && r.photo?.url && (
              <div className="relative mb-5 aspect-[4/5] bg-wash"><Image src={r.photo.url.replace(/^https?:\/\/[^/]+/, '')} alt={r.photo.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" /></div>
            )}
            <blockquote className="pr-6 font-serif text-[1.375rem] leading-snug">“{r.quote}”</blockquote>
            <figcaption className="mt-4 text-mute">{r.name}, {r.country}. {FORMS[r.service].label}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  )
}

export const NoReviews = ({ instagram }: { instagram: string }) => (
  <div className="max-w-2xl">
    <p className="text-lg text-mute">We publish a review only when the client has agreed to it. For our latest work, follow us on Instagram.</p>
    <a href={`https://www.instagram.com/${instagram}`} target="_blank" rel="noreferrer" className="btn btn-line mt-7">See @{instagram}</a>
  </div>
)
