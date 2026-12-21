'use client'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { COMMON, COUNTRIES, countryByCode } from '@/lib/countries'
import { FORMS, SERVICE_KEYS, type ServiceKey } from '@/lib/forms'
import { guessCountry } from '@/lib/guessCountry'
import { SENTENCE_PHOTO, PHOTOS } from '@/lib/photos'
import { Arrow } from './bits'

const THE = new Set(['GB', 'US', 'AE', 'NL', 'PH', 'MV', 'BS', 'GM'])
const spoken = (code: string) => (THE.has(code) ? 'the ' : '') + countryByCode(code)!.name

/** The first two answers of the request form, asked as a sentence. */
export function RequestSentence() {
  const router = useRouter()
  const [service, setService] = useState<ServiceKey>('bridal')
  const [country, setCountry] = useState('GB')
  // Photos already seen stay underneath, so a new one can fade in over the last.
  const [stack, setStack] = useState<ServiceKey[]>(['bridal'])
  useEffect(() => { const c = guessCountry(); if (c) setCountry(c) }, [])

  const pick = (key: ServiceKey) => {
    setService(key)
    setStack((s) => [...s.filter((k) => k !== key), key])
  }

  return (
    <section aria-label="Start a request" className="grid lg:grid-cols-[7fr_5fr]">
      <form
        className="wrap flex flex-col justify-center py-14 lg:py-24 xl:pl-[max(2.5rem,calc((100vw-90rem)/2+2.5rem))]"
        onSubmit={(e) => { e.preventDefault(); router.push(`/request?service=${service}&country=${country}`) }}
      >
        <div className="font-serif text-[clamp(2rem,1.2rem+3.4vw,4.25rem)] leading-[1.28] tracking-[-0.02em]">
          I live in{' '}
          <Pick id="sentence-country" label="Country you live in" shown={spoken(country)} value={country} onChange={setCountry}>
            <optgroup label="Most common">{COMMON.map((c) => <option key={c.code} value={c.code}>{c.name}</option>)}</optgroup>
            <optgroup label="All countries">{COUNTRIES.map((c) => <option key={c.code} value={c.code}>{c.name}</option>)}</optgroup>
          </Pick>{' '}
          and I need{' '}
          <Pick id="sentence-service" label="What you need" shown={FORMS[service].need} value={service} onChange={(v) => pick(v as ServiceKey)}>
            {SERVICE_KEYS.map((k) => <option key={k} value={k}>{FORMS[k].need}</option>)}
          </Pick>
        </div>
        <button className="btn btn-solid mt-10 self-start">Start this request <Arrow /></button>
      </form>
      <div className="relative order-first aspect-[4/3] overflow-hidden bg-wash lg:order-none lg:aspect-auto lg:min-h-[40rem]">
        {stack.map((k) => (
          <Image key={k} src={`/photos/${SENTENCE_PHOTO[k]}.jpg`} alt={k === service ? PHOTOS[SENTENCE_PHOTO[k]][0] : ''} fill sizes="(min-width: 1024px) 42vw, 100vw" className="fade object-cover" style={{ objectPosition: PHOTOS[SENTENCE_PHOTO[k]][1] }} />
        ))}
      </div>
    </section>
  )
}

/** A native select stretched invisibly over its own answer, so the words wrap like the rest of the sentence. */
function Pick({ id, label, shown, value, onChange, children }: { id: string; label: string; shown: string; value: string; onChange: (v: string) => void; children: React.ReactNode }) {
  return (
    <span className="relative inline-block border-b-2 border-ink transition-colors focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-ink hover:bg-wash">
      <span aria-hidden>{shown}<svg viewBox="0 0 12 8" className="ml-[0.3em] inline-block w-[0.32em] align-middle" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="m1 1.5 5 5 5-5" /></svg></span>
      <select id={id} aria-label={label} value={value} onChange={(e) => onChange(e.target.value)} className="absolute inset-0 h-full w-full cursor-pointer text-base opacity-0">{children}</select>
    </span>
  )
}
