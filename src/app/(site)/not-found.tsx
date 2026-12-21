import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="wrap section">
      <h1 className="h-display max-w-3xl">We couldn’t find that page</h1>
      <p className="mt-5 text-lg text-mute">The link may be old. These will get you moving again.</p>
      <div className="mt-8 flex flex-wrap gap-3"><Link href="/services" className="btn btn-solid">See our services</Link><Link href="/" className="btn btn-line">Go to the homepage</Link></div>
    </section>
  )
}
