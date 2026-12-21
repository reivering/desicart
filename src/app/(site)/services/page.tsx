import type { Metadata } from 'next'
import { PhotoLink } from '@/components/bits'
import { PageEnd } from '@/components/PageEnd'
import { getServiceCards } from '@/lib/data'
import { FORM_PHOTO } from '@/lib/photos'

export const metadata: Metadata = {
  title: 'Our services',
  description: 'Bridal, groom and personal shopping, event planning, gifts, décor, stays and yachts in Pakistan, arranged for clients worldwide.',
  alternates: { canonical: '/services' },
}

export default async function Services() {
  const cards = await getServiceCards()
  return (
    <>
      <section className="wrap pt-12 pb-16 lg:pt-20 lg:pb-24">
        <h1 className="h-display max-w-4xl">Everything we can arrange in Pakistan</h1>
        <p className="mt-5 max-w-xl text-lg text-mute">Every request is quoted for you, so you won’t find price lists here. Choose the closest service and tell us what you have in mind.</p>
        <div className="mt-10 grid grid-cols-2 gap-x-1 lg:mt-14 lg:grid-cols-4">
          {cards.map((c) => <PhotoLink key={c.form} href={c.href} title={c.title} text={c.summary} photo={FORM_PHOTO[c.form]} upload={c.photo} ratio="aspect-[3/4]" sizes="(min-width: 1024px) 25vw, 50vw" />)}
        </div>
      </section>
      <PageEnd title="Not on the list? Ask us anyway." cta="Send a request" service="other" />
    </>
  )
}
