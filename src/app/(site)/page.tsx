import Link from 'next/link'
import { Photo, PhotoLink } from '@/components/bits'
import { PageEnd } from '@/components/PageEnd'
import { RequestSentence } from '@/components/RequestSentence'
import { NoReviews, ReviewGrid } from '@/components/Reviews'
import { getReviews, getServiceCards, getSettings } from '@/lib/data'
import { FORM_PHOTO } from '@/lib/photos'

export const metadata = { alternates: { canonical: '/' } }

const FACTS = ['Sourced in Karachi and across Pakistan', 'Shipped worldwide in one parcel', 'Photos and videos as your order progresses', 'A written quote before you pay']

const STEPS = [
  ['Share your brief', 'What you need, your budget, and any pictures you have saved.'],
  ['We go and look', 'We visit designers, boutiques and vendors, then send you options with prices.'],
  ['You approve', 'We buy only what you choose, manage stitching and alterations, and check the quality.'],
  ['We deliver', 'Packed into one parcel and shipped to you, or arranged for you on the ground in Pakistan.'],
]

const WORRIES = [
  ['Will it look like the picture?', 'You see our own photos and videos of the actual item before it leaves Pakistan.'],
  ['Will it fit?', 'We send a measurement guide, go through your numbers on WhatsApp, and check the finished piece against them. Alterations happen before shipping.'],
  ['Will it arrive in time?', 'Tell us the date you need it. We confirm a timeline before you pay and say so if the date is too tight. For regular stitching we aim for about 10 days.'],
  ['Is my money safe?', 'You get a written quote first. It lists the items, our service charge, stitching and shipping separately, so you can see where every rupee goes.'],
  ['Are there hidden charges?', 'Shipping depends on weight, so we confirm it once your parcel is packed. Customs duty is set by your country, and we tell you what to expect.'],
]

export default async function Home() {
  const [cards, settings, reviews] = await Promise.all([getServiceCards(), getSettings(), getReviews()])
  return (
    <>
      <section className="grid gap-1 lg:h-[clamp(35rem,calc(100svh-11.5rem),50rem)] lg:grid-cols-[6fr_4fr_4fr]">
        <div className="order-last flex flex-col justify-center px-5 pt-7 pb-12 lg:order-none lg:px-10 lg:py-10 min-[90rem]:pl-[calc((100vw-90rem)/2+2.5rem)]">
          <h1 className="h-display">Bringing Pakistan Closer to You</h1>
          <p className="mt-5 max-w-md text-[1.0625rem] text-mute">Personal shopping and concierge for anyone who can’t be there. Bridal and groom outfits, gifts, events and stays, handled by our team in Pakistan.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <Link href="/request" className="btn btn-solid">Request a Service</Link>
            <Link href="/services" className="btn btn-line">Explore Our Services</Link>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-1 lg:col-span-2">
          <div className="unveil relative aspect-[4/5] bg-wash sm:aspect-square lg:aspect-auto"><Photo name="hero-bride" upload={settings.heroLeft} priority sizes="(min-width: 1024px) 29vw, 50vw" /></div>
          <div className="unveil relative aspect-[4/5] bg-wash [animation-delay:140ms] sm:aspect-square lg:aspect-auto"><Photo name="hero-groom" upload={settings.heroRight} priority sizes="(min-width: 1024px) 29vw, 50vw" /></div>
        </div>
      </section>

      <ul className="wrap grid grid-cols-2 gap-x-6 gap-y-3 border-b border-line py-7 text-[0.9375rem] leading-snug lg:flex lg:justify-between lg:py-8">
        {FACTS.map((f) => <li key={f}>{f}</li>)}
      </ul>

      <section className="wrap section pb-8! lg:pb-14!">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-3 lg:mb-12">
          <h2 className="h-section">What we can do for you</h2>
          <Link href="/services" className="py-2 underline underline-offset-[6px]">See all services</Link>
        </div>
        <div className="grid grid-cols-2 gap-x-1 lg:grid-cols-6">
          {cards.map((c, i) => (
            <div key={c.form} className={i < 2 ? 'lg:col-span-3' : 'lg:col-span-2'}>
              <PhotoLink href={c.href} title={c.title} text={c.summary} photo={FORM_PHOTO[c.form]} upload={c.photo} ratio={i < 2 ? 'aspect-[4/5] lg:aspect-square' : 'aspect-[4/5]'} sizes={i < 2 ? '(min-width: 1024px) 48vw, 50vw' : '(min-width: 1024px) 32vw, 50vw'} />
            </div>
          ))}
        </div>
        <p className="mt-4 max-w-3xl border-t border-line pt-6 text-lg">
          Run a boutique abroad? We source in bulk for shops and resellers too.{' '}
          <Link href="/request?service=personal&type=bulk" className="underline underline-offset-4">Ask about bulk orders</Link>
        </p>
      </section>

      <RequestSentence />

      <section className="wrap section">
        <h2 className="h-section max-w-2xl">Five things everyone asks before they order</h2>
        <dl className="mt-10 border-t border-ink lg:mt-14">
          {WORRIES.map(([q, a]) => (
            <div key={q} className="grid gap-2 border-b border-line py-7 lg:grid-cols-[5fr_7fr] lg:gap-10 lg:py-9">
              <dt className="font-serif text-2xl leading-tight lg:text-[1.75rem]">{q}</dt>
              <dd className="max-w-2xl text-mute">{a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section>
        <div className="relative aspect-[4/3] overflow-hidden bg-wash lg:aspect-[21/9]"><Photo name="stay-lahore" sizes="100vw" /></div>
        <div className="wrap grid gap-6 pt-8 lg:grid-cols-[7fr_5fr] lg:gap-16 lg:pt-12">
          <h2 className="h-section max-w-xl">Coming to Pakistan for a wedding, or just to be home?</h2>
          <div>
            <p className="text-mute">We plan the event, find the venue, book the hotel and send the driver. Ask for all of it, or only for the part you need.</p>
            <Link href="/services/events-and-stay" className="btn btn-line mt-6">Plan an event or stay</Link>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="wrap section grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div className="relative aspect-[4/3] bg-wash lg:aspect-[4/5]"><Photo name="tailor" sizes="(min-width: 1024px) 40vw, 100vw" /></div>
        <div className="flex flex-col justify-center">
          <h2 className="h-section">How it works</h2>
          <ol className="mt-8">
            {STEPS.map(([title, text], i) => (
              <li key={title} className="grid grid-cols-[2.5rem_1fr] border-t border-line py-6">
                <span className="h-item text-mute tabular-nums">{i + 1}</span>
                <div><h3 className="h-item">{title}</h3><p className="mt-1.5 max-w-prose text-mute">{text}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="wrap section">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 lg:mb-10">
            <h2 className="h-section">What our clients say</h2>
            {reviews.length > 0 && <Link href="/reviews" className="py-2 underline underline-offset-[6px]">All reviews</Link>}
          </div>
          {reviews.length ? <ReviewGrid reviews={reviews.slice(0, 3)} /> : <NoReviews instagram={settings.instagram} />}
        </div>
      </section>

      <PageEnd />
    </>
  )
}
