import type { Metadata, Viewport } from 'next'
import { Instrument_Sans, Newsreader } from 'next/font/google'
import Link from 'next/link'
import { JsonLd } from '@/components/bits'
import { ContactDock } from '@/components/ContactDock'
import { Header, Wordmark } from '@/components/Header'
import { chatFor, getServiceCards, getSettings } from '@/lib/data'
import './globals.css'

const serif = Newsreader({ subsets: ['latin'], variable: '--font-newsreader', axes: ['opsz'] })
const sans = Instrument_Sans({ subsets: ['latin', 'latin-ext'], variable: '--font-instrument' })
const SITE = process.env.SITE_URL || 'http://localhost:3000'

// Content lives in a local database that the team edits, so pages are always rendered from it.
export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: 'The DesiCart | Personal shopping and concierge in Pakistan', template: '%s | The DesiCart' },
  description: 'Bridal and personal shopping, gifts, décor, events and stays in Pakistan, arranged for you from anywhere in the world.',
  openGraph: { siteName: 'The DesiCart', type: 'website', images: [{ url: '/photos/og.jpg', width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image' },
}
export const viewport: Viewport = { themeColor: '#ffffff' }

export default async function Layout({ children }: { children: React.ReactNode }) {
  const [settings, cards] = await Promise.all([getSettings(), getServiceCards()])
  const chat = chatFor(settings)
  const instagram = `https://www.instagram.com/${settings.instagram}`
  const links = cards.map(({ title, href, form }) => ({ title, href, form }))

  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-ink focus:px-4 focus:py-3 focus:text-paper">Skip to content</a>
        {settings.announcement && <p className="border-b border-line px-5 py-2 text-center text-[0.8125rem]">{settings.announcement}</p>}
        <Header cards={links} chat={chat} />
        <main id="main">{children}</main>
        <footer id="contact" className="border-t border-line pb-24 lg:pb-10">
          <div className="wrap grid grid-cols-2 gap-x-6 gap-y-10 py-14 lg:grid-cols-[5fr_3fr_2fr_3fr] lg:py-20">
            <div className="col-span-2 lg:col-span-1">
              <Link href="/" aria-label="The DesiCart, home" className="inline-block"><Wordmark /></Link>
              <p className="mt-5 max-w-xs text-mute">From shopping and gifting to celebrations and experiences, The DesiCart brings Pakistan closer to you.</p>
            </div>
            <FooterList title="Services" links={cards.map((c) => [c.title, c.href])} />
            <FooterList title="The DesiCart" links={[['About', '/about'], ['Reviews', '/reviews'], ['Shipping cost', '#shipping'], ['Policies', '/policies']]} />
            <div className="col-span-2 lg:col-span-1">
              <h2 className="h-item">Contact</h2>
              <ul className="mt-3 [&_a]:inline-block [&_a]:py-1.5 [&_a]:underline-offset-4 [&_a]:hover:underline">
                {settings.whatsapp && <li><a href={chat.url} target="_blank" rel="noreferrer">WhatsApp {settings.whatsapp}</a></li>}
                {settings.email && <li><a href={`mailto:${settings.email}`}>{settings.email}</a></li>}
                <li><a href={instagram} target="_blank" rel="noreferrer">Instagram @{settings.instagram}</a></li>
                <li><Link href="/request">Send a request</Link></li>
              </ul>
            </div>
          </div>
          <p className="wrap text-sm text-mute">© {new Date().getFullYear()} The DesiCart. Karachi, Pakistan.</p>
        </footer>
        <ContactDock chat={chat} pages={links} />
        <JsonLd data={{
          '@context': 'https://schema.org', '@type': 'ProfessionalService', '@id': `${SITE}/#business`, name: 'The DesiCart', url: SITE,
          image: `${SITE}/photos/og.jpg`, description: metadata.description, sameAs: [instagram], areaServed: 'Worldwide',
          address: { '@type': 'PostalAddress', addressLocality: 'Karachi', addressCountry: 'PK' },
          ...(settings.whatsapp && { telephone: settings.whatsapp }), ...(settings.email && { email: settings.email }),
        }} />
      </body>
    </html>
  )
}

const FooterList = ({ title, links }: { title: string; links: string[][] }) => (
  <div>
    <h2 className="h-item">{title}</h2>
    <ul className="mt-3">{links.map(([label, href]) => <li key={label}><Link href={href} className="inline-block py-1.5 underline-offset-4 hover:underline">{label}</Link></li>)}</ul>
  </div>
)
