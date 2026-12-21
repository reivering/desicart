import 'server-only'
import config from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'
import type { Service, Setting } from '@/payload-types'
import type { ServiceKey } from './forms'

const db = () => getPayload({ config })

export const getSettings = cache(async () => (await db()).findGlobal({ slug: 'settings', depth: 1 }))
export const getShipping = cache(async () => (await db()).findGlobal({ slug: 'shipping' }))
export const getPolicies = cache(async () => (await db()).findGlobal({ slug: 'policies' }))
export const getServices = cache(async () => (await (await db()).find({ collection: 'services', limit: 50, depth: 1, sort: 'id' })).docs)
export const getReviews = cache(
  async () => (await (await db()).find({ collection: 'testimonials', where: { approved: { equals: true } }, sort: '-createdAt', limit: 60, depth: 1 })).docs,
)

export type ServiceCard = { form: ServiceKey; title: string; summary: string; href: string; photo?: Service['photo'] }

/** Growth order from the client's brief. */
const ORDER: ServiceKey[] = ['bridal', 'groom', 'personal', 'event', 'gift', 'decor', 'stay', 'yacht']

/** One card per request form. Events and Stay share a page but are separate choices for the visitor. */
export async function getServiceCards(): Promise<ServiceCard[]> {
  const cards = (await getServices()).flatMap((s): ServiceCard[] => {
    const href = `/services/${s.slug}`
    const parts = s.groups.filter((g) => g.anchor)
    if (!parts.length) return [{ form: s.form, title: s.title, summary: s.summary, href, photo: s.photo }]
    return parts.map((g) => ({ form: g.anchor!, title: g.title, summary: g.text, href: `${href}#${g.anchor}` }))
  })
  return cards.sort((a, b) => ORDER.indexOf(a.form) - ORDER.indexOf(b.form))
}

export type Chat = { label: string; url: string; whatsapp: boolean }

/** Chat buttons open WhatsApp once a number is saved, and Instagram messages until then. */
export function chatFor(settings: Setting): Chat {
  const digits = settings.whatsapp?.replace(/\D/g, '')
  return digits
    ? { label: 'Chat on WhatsApp', url: `https://wa.me/${digits}`, whatsapp: true }
    : { label: 'Message us on Instagram', url: `https://ig.me/m/${settings.instagram}`, whatsapp: false }
}

export const withMessage = (chat: Chat, text: string) => (chat.whatsapp ? `${chat.url}?text=${encodeURIComponent(text)}` : chat.url)
