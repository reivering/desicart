import { randomInt } from 'node:crypto'
import config from '@payload-config'
import { after, NextResponse } from 'next/server'
import { getPayload } from 'payload'
import sharp from 'sharp'
import { FORMS, MAX_IMAGE_BYTES, MAX_IMAGES, validateInquiry, type Inquiry, type Values } from '@/lib/forms'

const MAX_BODY = MAX_IMAGES * MAX_IMAGE_BYTES + 1024 * 1024
// No 0/O or 1/I, because people read these out loud.
const ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'
const newRef = () => 'TDC-' + Array.from({ length: 6 }, () => ALPHABET[randomInt(ALPHABET.length)]).join('')

const fail = (message: string, status: number, errors: Record<string, string> = {}) =>
  NextResponse.json({ message, errors }, { status })

// shortcut: counts live in this process, move them to the database if the site ever runs on several servers
const recent = new Map<string, number[]>()
function tooMany(ip: string) {
  const now = Date.now()
  if (recent.size > 5000) recent.clear()
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < 10 * 60_000)
  recent.set(ip, [...hits, now])
  return hits.length >= 10
}

export async function POST(req: Request) {
  // Without a proxy header everyone would share one bucket, so the limit applies only when the address is known.
  const ip = req.headers.get('x-forwarded-for')?.split(',').at(-1)?.trim()
  if (ip && tooMany(ip)) return fail('Too many requests from this connection. Please try again in a few minutes.', 429)
  const length = Number(req.headers.get('content-length'))
  if (!length || length > MAX_BODY) return fail('The pictures are too large to send together. Remove a few and try again.', 413)

  let form: FormData
  try {
    form = await req.formData()
  } catch {
    return fail('We could not read that request. Please try again.', 400)
  }

  const values: Values = {}
  for (const [key, value] of form) if (typeof value === 'string') (values[key] ??= []).push(value)

  // Hidden from people. Bots fill it in and are told it worked.
  if (values.website?.[0]) return NextResponse.json({ ref: newRef() })

  const token = values.token?.[0] ?? ''
  if (!/^[\w-]{16,64}$/.test(token)) return fail('Please reload the page and try again.', 400)

  const { errors, inquiry } = validateInquiry(values)
  if (!inquiry) return fail('Please check the highlighted answers.', 422, errors)

  const files = form.getAll('images').filter((f): f is File => f instanceof File && f.size > 0)
  if (files.length > MAX_IMAGES) return fail('Please check the highlighted answers.', 422, { images: `Send up to ${MAX_IMAGES} pictures.` })
  const pictures: Buffer[] = []
  for (const file of files) {
    const data = Buffer.from(await file.arrayBuffer())
    const format = file.size <= MAX_IMAGE_BYTES && (await sharp(data).metadata().catch(() => null))?.format
    if (!format || !['jpeg', 'png', 'webp'].includes(format))
      return fail('Please check the highlighted answers.', 422, { images: `We could not use “${file.name}”. Send a JPG, PNG or WEBP under 10 MB.` })
    pictures.push(data)
  }

  const payload = await getPayload({ config })
  const findExisting = async () =>
    (await payload.find({ collection: 'inquiries', where: { token: { equals: token } }, limit: 1, depth: 0 })).docs[0]

  // A retry after a dropped connection must not create a second request.
  const existing = await findExisting()
  if (existing) return NextResponse.json({ ref: existing.ref })

  const images: number[] = []
  try {
    for (const data of pictures) {
      const file = { data, size: data.length, mimetype: 'image/' + (await sharp(data).metadata()).format, name: `${crypto.randomUUID()}.webp` }
      images.push((await payload.create({ collection: 'inquiry-files', data: {}, file })).id)
    }
    const doc = await payload.create({ collection: 'inquiries', data: { ...inquiry, ref: newRef(), token, status: 'new', images } })
    after(() => notify(payload, doc.id, doc.ref, inquiry, images.length))
    return NextResponse.json({ ref: doc.ref })
  } catch (error) {
    for (const id of images) await payload.delete({ collection: 'inquiry-files', id }).catch(() => {})
    const twin = await findExisting()
    if (twin) return NextResponse.json({ ref: twin.ref })
    payload.logger.error({ err: error, msg: 'Could not save an inquiry' })
    return fail('We could not save your request. Nothing was sent. Please try again.', 500)
  }
}

/** The inquiry is already saved, so a mail failure is logged and never shown to the customer. */
async function notify(payload: Awaited<ReturnType<typeof getPayload>>, id: number, ref: string, q: Inquiry, pictureCount: number) {
  if (!process.env.SMTP_HOST) return
  const service = FORMS[q.service].label
  const send = (to: string | undefined, subject: string, lines: string[], replyTo?: string) =>
    to &&
    payload.sendEmail({ to, subject, text: lines.join('\n'), replyTo }).catch((err) => payload.logger.error({ err, msg: `Email failed for ${ref}` }))

  await Promise.all([
    send(process.env.TEAM_EMAIL, `${ref}: ${service} for ${q.name}, ${q.country}`, [
      `${service} (${ref})`, '',
      `Name: ${q.name}`, `WhatsApp: https://wa.me/${q.whatsapp.slice(1)}`, `Email: ${q.email}`, `Country: ${q.country}`, '',
      ...q.answers.map((a) => `${a.question.replace(/\?$/, '')}: ${a.answer}`), '',
      q.notes, '',
      `Reference pictures: ${pictureCount}`,
      `Open it: ${process.env.SITE_URL}/admin/collections/inquiries/${id}`,
    ], q.email),
    send(q.email, `We have your request (${ref})`, [
      'Thank you for contacting The DesiCart.', '',
      `We have received your ${service} request. Your reference is ${ref}.`,
      'Our team will read it and reply on WhatsApp or by email with options and prices.', '',
      'The DesiCart',
    ]),
  ])
}
