import Link from 'next/link'
import { chatFor, getSettings, getShipping, withMessage } from '@/lib/data'
import type { ServiceKey } from '@/lib/forms'
import { ShippingCalculator } from './ShippingCalculator'

export async function PageEnd({ service, title = 'Tell us what you need from Pakistan.', cta = 'Request a Service', closing = true }: {
  service?: ServiceKey; title?: string; cta?: string; closing?: boolean
}) {
  const [shipping, settings] = await Promise.all([getShipping(), getSettings()])
  const chat = chatFor(settings)
  return (
    <>
      <ShippingCalculator
        confirmed={Boolean(shipping.confirmed)}
        rates={(shipping.rates ?? []).map(({ country, firstKg, extraKg }) => ({ country, firstKg, extraKg }))}
        currencies={(shipping.currencies ?? []).map(({ code, pkr }) => ({ code, pkr }))}
      />
      {closing && (
        <section className="wrap section text-center">
          <h2 className="h-display mx-auto max-w-4xl">{title}</h2>
          <p className="mx-auto mt-5 max-w-md text-mute">Sending a request is free, and you only pay after approving a written quote.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href={service ? `/request?service=${service}` : '/request'} className="btn btn-solid">{cta}</Link>
            <a href={withMessage(chat, 'Hello, I have a question about The DesiCart.')} target="_blank" rel="noreferrer" className="btn btn-line">{chat.label}</a>
          </div>
        </section>
      )}
    </>
  )
}
