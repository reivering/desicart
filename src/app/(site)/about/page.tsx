import type { Metadata } from 'next'
import { Photo } from '@/components/bits'
import { PageEnd } from '@/components/PageEnd'

export const metadata: Metadata = {
  title: 'About',
  description: 'The DesiCart is a personal shopping and lifestyle concierge that gives people abroad one point of contact in Pakistan.',
  alternates: { canonical: '/about' },
}

const PROMISES = [
  ['One person to message', 'You don’t chase the designer, the tailor and the courier. You talk to us, and we talk to them.'],
  ['Any budget', 'A lawn suit gets the same attention as a bridal outfit. We work to the figure you give us.'],
  ['Only what you approve', 'Nothing is bought, cut or booked until you have seen it and said yes.'],
  ['Honest about limits', 'If a date is too tight or an item can’t be shipped, we tell you at the start.'],
]

export default function About() {
  return (
    <>
      <section className="wrap pt-12 lg:pt-20">
        <h1 className="h-display max-w-5xl">Someone in Pakistan you can ask, who isn’t your aunt</h1>
      </section>
      <div className="relative mt-10 aspect-[4/3] bg-wash lg:mt-14 lg:aspect-[21/9]"><Photo name="merchant" priority sizes="100vw" /></div>
      <section className="wrap section grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <h2 className="h-section">Why The DesiCart exists</h2>
        <div className="max-w-prose space-y-5 text-lg text-mute">
          <p>If you live abroad, getting something from Pakistan usually means asking a relative. They visit the shops, argue with the tailor, collect the order and work out the shipping. It is a lot to ask, and it is hard to complain when it goes wrong.</p>
          <p>The DesiCart does that job professionally. Founded by Hiba and based in Karachi, we shop, source, plan and send on behalf of people in the UK, the US, Canada, the UAE, Australia, Malaysia and beyond.</p>
          <p>It started with personal shopping. Today you can also ask us for a wedding wardrobe, a gift for your parents, a mehndi in Lahore, a driver at the airport or an evening on a yacht.</p>
        </div>
      </section>
      <section className="border-t border-line">
        <div className="wrap section">
          <h2 className="h-section">What you can hold us to</h2>
          <dl className="mt-8 grid gap-x-10 sm:grid-cols-2 lg:mt-12">
            {PROMISES.map(([t, d]) => <div key={t} className="border-t border-line py-7"><dt className="h-item">{t}</dt><dd className="mt-2 max-w-md text-mute">{d}</dd></div>)}
          </dl>
        </div>
      </section>
      <PageEnd />
    </>
  )
}
