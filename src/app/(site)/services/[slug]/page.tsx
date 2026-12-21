import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { JsonLd, Photo } from '@/components/bits'
import { PageEnd } from '@/components/PageEnd'
import { chatFor, getServices, getSettings, withMessage } from '@/lib/data'
import type { ServiceKey } from '@/lib/forms'
import { FORM_PHOTO, GALLERY, HERO_PHOTO } from '@/lib/photos'

type Props = { params: Promise<{ slug: string }> }

const SITE = process.env.SITE_URL || 'http://localhost:3000'

/** Page titles in the words people search for. */
const SEARCH_TITLE: Record<string, string> = {
  'bridal-shopping': 'Pakistani bridal shopping from abroad',
  'groom-shopping': 'Sherwanis and groom shopping from Pakistan',
  'personal-shopping': 'Personal shopper in Pakistan, shipping worldwide',
  'send-a-gift': 'Send gifts to Pakistan from abroad',
  decor: 'Mehndi, Eid and home décor from Pakistan',
  'events-and-stay': 'Wedding planning and stays in Pakistan',
  'yacht-experiences': 'Private yacht experiences in Pakistan',
}

/** What the button calls the thing being asked for. */
const CTA: Record<ServiceKey, string> = {
  bridal: 'Request Bridal Shopping', groom: 'Request Groom Shopping', personal: 'Request Personal Shopping', gift: 'Send a Gift',
  decor: 'Request Décor', event: 'Plan an Event', stay: 'Arrange a Stay', yacht: 'Request a Yacht', other: 'Send a Request',
}

const find = async ({ params }: Props) => {
  const { slug } = await params
  return (await getServices()).find((s) => s.slug === slug) ?? notFound()
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const s = await find(props)
  return { title: SEARCH_TITLE[s.slug] ?? s.title, description: s.intro, alternates: { canonical: `/services/${s.slug}` } }
}

export default async function ServicePage(props: Props) {
  const [s, settings] = await Promise.all([find(props), getSettings()])
  const chat = chatFor(settings)
  const paths = s.groups.filter((g) => g.anchor)
  const own = (s.gallery ?? []).filter((m) => typeof m === 'object')
  const stock = GALLERY[s.slug] ?? []
  const request = (form: ServiceKey) => `/request?service=${form}`

  return (
    <>
      <section className="grid lg:min-h-[38rem] lg:grid-cols-2">
        <div className="wrap order-last flex flex-col justify-center pt-8 pb-14 lg:order-none lg:py-16 min-[90rem]:pl-[calc((100vw-90rem)/2+2.5rem)]">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-mute lg:mb-10">
            <ol className="flex flex-wrap gap-x-2">
              <li><Link href="/" className="inline-block py-1 hover:underline">Home</Link> /</li>
              <li><Link href="/services" className="inline-block py-1 hover:underline">Services</Link> /</li>
              <li aria-current="page" className="py-1 text-ink">{s.title}</li>
            </ol>
          </nav>
          <h1 className="h-display max-w-xl">{s.heading}</h1>
          <p className="mt-5 max-w-lg text-[1.0625rem] text-mute">{s.intro}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {paths.length ? paths.map((g, i) => <Link key={g.anchor} href={`#${g.anchor}`} className={`btn ${i ? 'btn-line' : 'btn-solid'}`}>{g.title}</Link>) : (
              <>
                <Link href={request(s.form)} className="btn btn-solid">{CTA[s.form]}</Link>
                <a href={withMessage(chat, `Hello, I have a question about ${s.title}.`)} target="_blank" rel="noreferrer" className="btn btn-line">{chat.label}</a>
              </>
            )}
          </div>
        </div>
        <div className="unveil relative aspect-[4/5] bg-wash sm:aspect-[4/3] lg:aspect-auto"><Photo name={HERO_PHOTO[s.slug]} upload={s.photo} priority sizes="(min-width: 1024px) 50vw, 100vw" /></div>
      </section>

      {s.groups.map((g) => (
        <section key={g.id} id={g.anchor ?? undefined} className="border-t border-line">
          <div className={`wrap section grid gap-10 lg:gap-16 ${g.anchor ? 'lg:grid-cols-[5fr_7fr]' : 'lg:grid-cols-[4fr_8fr]'}`}>
            <div>
              <h2 className="h-section">{g.title}</h2>
              <p className="mt-4 max-w-sm text-lg text-mute">{g.text}</p>
              {g.anchor && (
                <>
                  <Link href={request(g.anchor)} className="btn btn-solid mt-7">{CTA[g.anchor]}</Link>
                  <div className="relative mt-10 aspect-[4/3] bg-wash"><Photo name={g.anchor === 'event' ? 'decor-mehndi' : FORM_PHOTO.stay} sizes="(min-width: 1024px) 40vw, 100vw" /></div>
                </>
              )}
            </div>
            <dl className="grid content-start gap-x-10 sm:grid-cols-2">
              {(g.items ?? []).map((item) => (
                <div key={item.id} className="border-t border-line py-6 lg:py-7">
                  <dt className="h-item">{item.title}</dt>
                  <dd className="mt-2 text-mute">{item.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      ))}
      {paths.length > 0 && (
        <p className="wrap -mt-6 pb-16 text-lg lg:-mt-12 lg:pb-24">Need both? <Link href="/request?service=event&scope=both" className="underline underline-offset-4">Ask for the event and the stay together.</Link></p>
      )}
      {s.slug === 'personal-shopping' && (
        <p className="wrap -mt-6 pb-16 text-lg lg:-mt-12 lg:pb-24">Buying for someone else? <Link href="/services/send-a-gift" className="underline underline-offset-4">Send a Gift</Link> covers wrapping, notes and delivery.</p>
      )}

      <section>
        <h2 className="sr-only">Photos</h2>
        <ul className="grid grid-cols-2 gap-1 lg:grid-cols-4">
          {(own.length ? own : stock).map((p, i) => (
            <li key={typeof p === 'string' ? p : p.id} className="relative aspect-[4/5] bg-wash">
              <Photo name={typeof p === 'string' ? p : stock[0]} upload={typeof p === 'string' ? null : p} sizes="(min-width: 1024px) 25vw, 50vw" />
            </li>
          ))}
        </ul>
        {!(own.length && s.galleryIsOurs) && <p className="wrap pt-3 text-sm text-mute">Photos on this page are for inspiration. They are not client orders.</p>}
      </section>

      <section className="wrap section">
        <h2 className="h-section">How it works</h2>
        <ol className="mt-8 grid gap-x-10 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
          {(s.steps ?? []).map((step, i) => (
            <li key={step.id} className="border-t border-ink py-6">
              <span className="h-item text-mute">{i + 1}</span>
              <h3 className="h-item mt-3 lg:mt-8">{step.title}</h3>
              <p className="mt-2 text-mute">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {Boolean(s.faqs?.length) && (
        <section className="border-t border-line">
          <div className="wrap section grid gap-8 lg:grid-cols-[4fr_8fr] lg:gap-16">
            <h2 className="h-section">Good to know</h2>
            <div className="border-t border-line">
              {s.faqs!.map((f) => (
                <details key={f.id} className="group border-b border-line">
                  <summary className="flex items-center justify-between gap-6 py-5">
                    <h3 className="h-item">{f.title}</h3>
                    <svg width="14" height="14" stroke="currentColor" strokeWidth="1.3" aria-hidden className="shrink-0"><path d="M0 7h14" /><path d="M7 0v14" className="group-open:hidden" /></svg>
                  </summary>
                  <p className="max-w-2xl pr-10 pb-7 text-mute">{f.text}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      <PageEnd service={s.form} cta={CTA[s.form]} title={paths.length ? 'When are you coming?' : 'Ready when you are.'} />
      <JsonLd data={[
        { '@context': 'https://schema.org', '@type': 'Service', name: s.title, description: s.intro, url: `${SITE}/services/${s.slug}`, areaServed: 'Worldwide', provider: { '@id': `${SITE}/#business` } },
        { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: (s.faqs ?? []).map((f) => ({ '@type': 'Question', name: f.title, acceptedAnswer: { '@type': 'Answer', text: f.text } })) },
      ]} />
    </>
  )
}
