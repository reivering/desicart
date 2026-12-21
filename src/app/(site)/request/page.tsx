import type { Metadata } from 'next'
import { PageEnd } from '@/components/PageEnd'
import { RequestForm } from '@/components/RequestForm'
import { countryByCode } from '@/lib/countries'
import { chatFor, getSettings } from '@/lib/data'
import { isServiceKey, type Values } from '@/lib/forms'

export const metadata: Metadata = {
  title: 'Request a service',
  description: 'Tell us what you need from Pakistan and get a personal quote. Sending a request is free.',
  alternates: { canonical: '/request' },
}

export default async function Request({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { service, country, type, scope } = await searchParams
  const code = typeof country === 'string' ? countryByCode(country)?.code : undefined
  const preset: Values = {
    ...(type === 'bulk' && { requestType: ['Boutique or reseller, in bulk'] }),
    ...(scope === 'both' && { scope: ['The event and our stay'] }),
  }
  return (
    <>
      <div className="group/page mx-auto w-full max-w-3xl px-5 pt-12 pb-20 lg:pt-20 lg:pb-28">
        <div className="group-has-data-sent/page:hidden">
          <h1 className="h-display">Tell us what you need</h1>
          <p className="mt-4 mb-10 max-w-xl text-lg text-mute">Answer what you can. We read every request ourselves and come back with options and a written quote.</p>
        </div>
        <RequestForm key={String(service)} service={isServiceKey(service) ? service : undefined} country={code} preset={preset} chat={chatFor(await getSettings())} today={new Date().toISOString().slice(0, 10)} />
      </div>
      <PageEnd closing={false} />
    </>
  )
}
