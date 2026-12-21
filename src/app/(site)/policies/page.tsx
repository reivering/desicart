import type { Metadata } from 'next'
import { PageEnd } from '@/components/PageEnd'
import { getPolicies } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Policies',
  description: 'How quotes, alterations, cancellations, shipping, customs and privacy work at The DesiCart.',
  alternates: { canonical: '/policies' },
}

const id = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-')

export default async function PoliciesPage() {
  const { sections, confirmed } = await getPolicies()
  return (
    <>
      <section className="wrap pt-12 pb-20 lg:pt-20 lg:pb-28">
        <h1 className="h-display">Policies</h1>
        {!confirmed && <p className="mt-5 max-w-prose text-lg text-mute">This is a plain summary. The terms written in your quote are the ones that apply to your order.</p>}
        <div className="mt-10 border-t border-ink lg:mt-14">
          {(sections ?? []).map((s) => (
            <section key={s.id} id={id(s.title)} className="grid gap-3 border-b border-line py-8 lg:grid-cols-[4fr_8fr] lg:gap-16 lg:py-10">
              <h2 className="h-item">{s.title}</h2>
              <p className="max-w-prose whitespace-pre-line text-mute">{s.text}</p>
            </section>
          ))}
        </div>
      </section>
      <PageEnd />
    </>
  )
}
