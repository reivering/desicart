'use client'
import { useEffect, useRef, useState } from 'react'
import { COMMON, COUNTRIES, countryByCode } from '@/lib/countries'
import { CURRENCIES, FORMS, IMAGE_TYPES, isAsked, MAX_IMAGES, SERVICE_KEYS, validateInquiry, type Field, type ServiceKey, type Values } from '@/lib/forms'
import { guessCountry } from '@/lib/guessCountry'
import type { Chat } from '@/lib/data'

type Picture = { id: string; file: File; url: string }
type Errors = Record<string, string>

/** Phone photos are 5 to 12 MB. Shrinking them here makes the upload quick on mobile data. */
async function shrink(file: File): Promise<File> {
  try {
    const bitmap = await createImageBitmap(file)
    const scale = Math.min(1, 2000 / Math.max(bitmap.width, bitmap.height))
    const canvas = document.createElement('canvas')
    canvas.width = Math.round(bitmap.width * scale)
    canvas.height = Math.round(bitmap.height * scale)
    const ctx = canvas.getContext('2d')!
    ctx.fillStyle = '#fff'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
    bitmap.close()
    const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, 'image/jpeg', 0.85))
    return blob && blob.size < file.size ? new File([blob], file.name, { type: 'image/jpeg' }) : file
  } catch {
    return file
  }
}

export function RequestForm({ service: initial, country, preset, chat, today }: { service?: ServiceKey; country?: string; preset: Values; chat: Chat; today: string }) {
  const [service, setService] = useState(initial)
  const [choosing, setChoosing] = useState(!initial)
  const [values, setValues] = useState<Values>({ ...preset, country: [country ?? ''], dial: [country ?? 'GB'], currency: [currencyFor(country)] })
  const [pictures, setPictures] = useState<Picture[]>([])
  const [errors, setErrors] = useState<Errors>({})
  const [problem, setProblem] = useState('')
  const [sending, setSending] = useState(false)
  const [ref, setRef] = useState('')
  const token = useRef('')
  const form = useRef<HTMLFormElement>(null)
  const details = useRef<HTMLHeadingElement>(null)
  const done = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    token.current = crypto.randomUUID?.() ?? Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, '0')).join('')
    const guess = !country && guessCountry()
    if (guess) setValues((v) => ({ ...v, country: [guess], dial: [guess], currency: [currencyFor(guess)] }))
  }, [country])

  useEffect(() => { if (ref) { done.current?.focus(); scrollTo({ top: 0 }) } }, [ref])

  const set = (name: string, value: string[]) => {
    setValues((v) => ({ ...v, [name]: value, ...(name === 'country' ? { dial: value } : {}) }))
    setErrors(({ [name]: _, ...rest }) => rest)
    setProblem('')
  }
  const one = (name: string) => values[name]?.[0] ?? ''

  const choose = (key: ServiceKey) => {
    setService(key)
    setErrors({})
  }
  const confirmService = () => {
    setChoosing(false)
    requestAnimationFrame(() => { details.current?.focus({ preventScroll: true }); details.current?.scrollIntoView({ block: 'start' }) })
  }

  const addPictures = (list: FileList | null) => {
    const all = Array.from(list ?? [])
    const usable = all.filter((f) => IMAGE_TYPES.includes(f.type))
    const room = MAX_IMAGES - pictures.length
    setErrors(({ images: _, ...rest }) =>
      usable.length < all.length ? { ...rest, images: 'Some files were skipped. Use JPG, PNG or WEBP pictures.' }
      : usable.length > room ? { ...rest, images: `You can send ${MAX_IMAGES} pictures. The rest were left out.` }
      : rest)
    setPictures([...pictures, ...usable.slice(0, room).map((file) => ({ id: `${file.name}-${file.size}-${Math.random()}`, file, url: URL.createObjectURL(file) }))])
  }
  const removePicture = (p: Picture) => { URL.revokeObjectURL(p.url); setPictures(pictures.filter((x) => x !== p)) }

  const showErrors = (found: Errors) => {
    setErrors(found)
    setProblem('Please check the highlighted answers.')
    requestAnimationFrame(() => {
      const first = form.current?.querySelector<HTMLElement>('[data-error="true"]')
      first?.scrollIntoView({ block: 'center' })
      first?.querySelector<HTMLElement>('input, select, textarea')?.focus({ preventScroll: true })
    })
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (sending || !service) return
    const all = { ...values, service: [service] }
    const check = validateInquiry(all)
    if (!check.inquiry) return showErrors(check.errors)

    setSending(true)
    setProblem('')
    try {
      const body = new FormData()
      for (const [k, list] of Object.entries(all)) for (const v of list) body.append(k, v)
      body.append('token', token.current)
      body.append('website', new FormData(form.current!).get('website') as string)
      for (const p of pictures) body.append('images', await shrink(p.file))
      const res = await fetch('/request/submit', { method: 'POST', body })
      const result = await res.json()
      if (res.ok) setRef(result.ref)
      else if (Object.keys(result.errors ?? {}).length) showErrors(result.errors)
      else setProblem(result.message)
    } catch {
      setProblem('The request did not go through. Check your connection and press the button again. Your answers are still here.')
    } finally {
      setSending(false)
    }
  }

  if (ref && service) {
    const text = `Hello, I just sent a ${FORMS[service].label} request. My reference is ${ref}.`
    return (
      <div data-sent="">
        <h1 ref={done} tabIndex={-1} className="h-display outline-none">Thank you! Our team will contact you soon</h1>
        <dl className="mt-8 grid grid-cols-[auto_1fr] gap-x-8 gap-y-2 border-y border-line py-6">
          <dt className="text-mute">Reference</dt><dd className="font-medium tabular-nums">{ref}</dd>
          <dt className="text-mute">Service</dt><dd>{FORMS[service].label}</dd>
          <dt className="text-mute">Reply to</dt><dd className="break-words">{one('email')}</dd>
          {pictures.length > 0 && <><dt className="text-mute">Pictures</dt><dd>{pictures.length} received</dd></>}
        </dl>
        <p className="mt-6 max-w-prose">We will read your request and reply on WhatsApp or by email with options and prices. Keep the reference in case you want to message us first.</p>
        <a className="btn btn-solid mt-8" href={chat.whatsapp ? `${chat.url}?text=${encodeURIComponent(text)}` : chat.url} target="_blank" rel="noreferrer">{chat.label}</a>
      </div>
    )
  }

  const spec = service && FORMS[service]
  const ask = { values, errors, set }
  return (
    <form ref={form} onSubmit={submit} noValidate>
      <fieldset className="border-t border-ink pt-8">
        <legend className="sr-only">What do you need?</legend>
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="h-section">{choosing || !spec ? 'What do you need?' : spec.label}</h2>
          {!choosing && <button type="button" onClick={() => setChoosing(true)} className="min-h-11 shrink-0 underline underline-offset-4">Change</button>}
        </div>
        {choosing && (
          <>
            <div className="mt-6 grid grid-cols-2 gap-1 sm:grid-cols-3">
              {SERVICE_KEYS.map((key) => (
                <label key={key} className="relative flex min-h-20 items-end border border-line p-3.5 leading-snug transition-colors hover:border-ink has-checked:border-ink has-checked:bg-ink has-checked:text-paper has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink sm:min-h-24 sm:p-4">
                  <input type="radio" name="service" value={key} checked={service === key} onChange={() => choose(key)} onClick={(e) => { if (e.detail) { choose(key); confirmService() } }} className="absolute size-px opacity-0" />
                  {FORMS[key].label}
                </label>
              ))}
            </div>
            {service && <button type="button" onClick={confirmService} className="btn btn-solid mt-6">Continue</button>}
          </>
        )}
      </fieldset>

      {!choosing && spec && (
        <>
          <section className="mt-12 border-t border-line pt-8">
            <h2 ref={details} tabIndex={-1} className="h-item outline-none">The details</h2>
            <p className="mt-1 text-sm text-mute">Skip anything you are not sure about. We only need the answers marked “needed”.</p>
            <div className="mt-6 grid gap-x-4 gap-y-7 sm:grid-cols-2">
              {(spec.fields as Field[]).filter((f) => isAsked(f, values)).map((f) => <Question key={`${service}-${f.name}`} field={f} today={today} {...ask} />)}
              <Row name="notes" label={spec.notesLabel} needed error={errors.notes} wide>
                <textarea id="notes" rows={5} maxLength={5000} className="field" placeholder={spec.notesHint} value={one('notes')} onChange={(e) => set('notes', [e.target.value])} {...described('notes', errors.notes)} />
              </Row>
              <div className="sm:col-span-2" data-error={Boolean(errors.images)}>
                <p id="images-label" className="font-medium">Reference pictures</p>
                <label
                  className="mt-2 flex min-h-24 flex-col items-center justify-center border border-dashed border-[#8a8a8a] px-4 py-5 text-center transition-colors hover:border-ink hover:bg-wash has-focus-visible:outline-2 has-focus-visible:outline-ink"
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => { e.preventDefault(); addPictures(e.dataTransfer.files) }}
                >
                  <span className="underline underline-offset-4">Add pictures</span>
                  <span id="images-hint" className="mt-1 text-sm text-mute">Screenshots are fine. Up to {MAX_IMAGES} pictures in JPG, PNG or WEBP, 10 MB each.</span>
                  <input id="images" type="file" multiple accept={IMAGE_TYPES.join()} aria-labelledby="images-label" aria-describedby="images-hint" className="absolute size-px opacity-0" onChange={(e) => { addPictures(e.target.files); e.target.value = '' }} />
                </label>
                {errors.images && <p role="alert" className="mt-2 text-sm text-error">{errors.images}</p>}
                {pictures.length > 0 && (
                  <ul className="mt-3 grid grid-cols-4 gap-1 sm:grid-cols-5">
                    {pictures.map((p, i) => (
                      <li key={p.id} className="relative aspect-square bg-wash">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={p.url} alt={`Your picture ${i + 1}`} className="size-full object-cover" />
                        <button type="button" aria-label={`Remove picture ${i + 1}`} onClick={() => removePicture(p)} className="absolute top-0 right-0 flex size-11 items-start justify-end">
                          <span className="flex size-7 items-center justify-center bg-ink text-paper"><svg width="10" height="10" stroke="currentColor" strokeWidth="1.5" aria-hidden><path d="m1 1 8 8M9 1 1 9" /></svg></span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </section>

          <section className="mt-12 border-t border-line pt-8">
            <h2 className="h-item">How to reach you</h2>
            <div className="mt-6 grid gap-x-4 gap-y-7 sm:grid-cols-2">
              <Row name="name" label="Full name" needed error={errors.name}>
                <input id="name" autoComplete="name" className="field" value={one('name')} onChange={(e) => set('name', [e.target.value])} {...described('name', errors.name)} />
              </Row>
              <Row name="country" label="Country you live in" needed error={errors.country}>
                <select id="country" autoComplete="country" className="field field-select" value={one('country')} onChange={(e) => set('country', [e.target.value])} {...described('country', errors.country)}>
                  <option value="">Choose a country</option>
                  <CountryOptions />
                </select>
              </Row>
              <Row name="phone" label="WhatsApp number" needed error={errors.phone}>
                <div className="flex">
                  {/* The list shows country names, the closed control only the code. */}
                  <div className="field field-select relative flex w-24 shrink-0 items-center border-r-0 focus-within:outline-2 focus-within:outline-ink">
                    <span aria-hidden>+{countryByCode(one('dial'))?.dial}</span>
                    <select id="dial" aria-label="Country code" className="absolute inset-0 w-full text-base opacity-0" value={one('dial')} onChange={(e) => set('dial', [e.target.value])}><CountryOptions dial /></select>
                  </div>
                  <input id="phone" type="tel" inputMode="tel" autoComplete="tel-national" className="field min-w-0" value={one('phone')} onChange={(e) => set('phone', [e.target.value])} {...described('phone', errors.phone)} />
                </div>
              </Row>
              <Row name="email" label="Email" needed error={errors.email}>
                <input id="email" type="email" autoComplete="email" className="field" value={one('email')} onChange={(e) => set('email', [e.target.value])} {...described('email', errors.email)} />
              </Row>
            </div>
            <div aria-hidden className="absolute -left-[9999px]"><label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
          </section>

          <div className="mt-10 border-t border-line pt-8">
            {problem && <p role="alert" className="mb-4 font-medium text-error">{problem}</p>}
            <button className="btn btn-solid w-full sm:w-auto sm:min-w-64" disabled={sending}>{sending ? (pictures.length ? 'Sending your pictures…' : 'Sending…') : 'Send my request'}</button>
            <p className="mt-4 max-w-prose text-sm text-mute">Free, with no obligation. Your details and pictures are used only to prepare your quote. <a href="/policies#privacy" target="_blank" className="text-ink underline underline-offset-4">How we handle privacy</a></p>
          </div>
        </>
      )}
    </form>
  )
}

const currencyFor = (country?: string) => ({ GB: 'GBP', US: 'USD', CA: 'CAD', AE: 'AED', AU: 'AUD', MY: 'MYR', PK: 'PKR' })[country ?? 'GB'] ?? 'USD'

const described = (name: string, error?: string) => ({ 'aria-invalid': Boolean(error), 'aria-describedby': error ? `${name}-error` : undefined })

const CountryOptions = ({ dial }: { dial?: boolean }) =>
  [['Most common', COMMON], ['All countries', COUNTRIES]].map(([label, list]) => (
    <optgroup key={label as string} label={label as string}>
      {(list as typeof COUNTRIES).map((c) => <option key={c.code} value={c.code}>{dial ? `+${c.dial} ${c.name}` : c.name}</option>)}
    </optgroup>
  ))

function Row({ name, label, needed, error, hint, wide, group, children }: { name: string; label: string; needed?: boolean; error?: string; hint?: string; wide?: boolean; group?: boolean; children: React.ReactNode }) {
  const title = <>{label}{needed && <span className="ml-2 text-sm font-normal text-mute">needed</span>}</>
  const rest = (
    <>
      {children}
      {hint && <p className="mt-1.5 text-sm text-mute">{hint}</p>}
      {error && <p id={`${name}-error`} role="alert" className="mt-2 text-sm text-error">{error}</p>}
    </>
  )
  const box = { 'data-error': Boolean(error), className: `min-w-0 ${wide ? 'sm:col-span-2' : ''}` }
  return group
    ? <fieldset {...box}><legend className="mb-2 font-medium">{title}</legend>{rest}</fieldset>
    : <div {...box}><label htmlFor={name} className="mb-2 block font-medium">{title}</label>{rest}</div>
}

function Question({ field: f, values, errors, set, today }: { field: Field; values: Values; errors: Errors; set: (name: string, value: string[]) => void; today: string }) {
  const picked = values[f.name] ?? []
  const error = errors[f.name]
  const row = { name: f.name, label: f.label, needed: f.required, error, hint: f.hint }

  if (f.options) {
    const multi = f.type === 'multi'
    return (
      <Row {...row} group wide>
        <div className="flex flex-wrap gap-2">
          {f.options.map((o) => (
            <label key={o} className="relative flex min-h-11 items-center border border-[#8a8a8a] px-4 py-2 text-[0.9375rem] leading-tight transition-colors hover:border-ink has-checked:border-ink has-checked:bg-ink has-checked:text-paper has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink">
              <input
                type={multi ? 'checkbox' : 'radio'} name={f.name} value={o} checked={picked.includes(o)} className="absolute size-px opacity-0"
                onChange={(e) => set(f.name, !multi ? [o] : e.target.checked ? [...picked, o] : picked.filter((x) => x !== o))}
              />
              {o}
            </label>
          ))}
        </div>
      </Row>
    )
  }

  const input = { id: f.name, value: picked[0] ?? '', onChange: (e: React.ChangeEvent<HTMLInputElement>) => set(f.name, [e.target.value]), ...described(f.name, error) }
  if (f.type === 'budget')
    return (
      <Row {...row}>
        <div className="flex">
          <select id="currency" aria-label="Budget currency" className="field field-select w-24 shrink-0 border-r-0" value={values.currency?.[0]} onChange={(e) => set('currency', [e.target.value])}>
            {CURRENCIES.map((c) => <option key={c}>{c}</option>)}
          </select>
          <input {...input} inputMode="numeric" maxLength={60} className="field min-w-0" />
        </div>
      </Row>
    )
  return (
    <Row {...row}>
      <input {...input} className="field" {...(f.type === 'date' ? { type: 'date', min: today } : f.type === 'number' ? { inputMode: 'numeric' as const } : { maxLength: 200 })} />
    </Row>
  )
}
