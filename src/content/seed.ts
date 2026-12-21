import type { Payload } from 'payload'
import { SERVICES } from './services.ts'

/** Fills an empty database once. It never touches content the team has edited. */
export async function seed(payload: Payload) {
  const { totalDocs } = await payload.count({ collection: 'services' })
  if (totalDocs) return

  await payload.updateGlobal({
    slug: 'settings',
    data: { announcement: 'Shopping and celebrations, straight from Pakistan', instagram: 'the.desicart' },
  })
  // Sample figures. The calculator labels them as such until "These are our real courier rates" is ticked.
  await payload.updateGlobal({
    slug: 'shipping',
    data: {
      confirmed: false,
      rates: [
        { country: 'United Kingdom', firstKg: 6500, extraKg: 2300 },
        { country: 'United States', firstKg: 8200, extraKg: 3100 },
        { country: 'Canada', firstKg: 8600, extraKg: 3300 },
        { country: 'United Arab Emirates', firstKg: 4200, extraKg: 1500 },
        { country: 'Australia', firstKg: 8800, extraKg: 3400 },
        { country: 'Malaysia', firstKg: 6200, extraKg: 2200 },
        { country: 'Saudi Arabia', firstKg: 4600, extraKg: 1700 },
        { country: 'Europe', firstKg: 7400, extraKg: 2700 },
        { country: 'Rest of the world', firstKg: 9500, extraKg: 3800 },
      ],
      currencies: [
        { code: 'USD', pkr: 281 },
        { code: 'GBP', pkr: 375 },
        { code: 'CAD', pkr: 203 },
        { code: 'AUD', pkr: 186 },
        { code: 'AED', pkr: 76.5 },
        { code: 'MYR', pkr: 68 },
      ],
    },
  })
  await payload.updateGlobal({
    slug: 'policies',
    data: {
      confirmed: false,
      sections: [
        { title: 'Quotes and payment', text: 'Sending a request is free. Once we understand what you need, you receive a written quote that lists the cost of the items, our service charge, stitching and shipping. We send payment instructions after you approve it.' },
        { title: 'Changes and alterations', text: 'Tell us about changes as early as you can. Once fabric is cut or a designer order is confirmed, some changes are no longer possible. Whether an alteration is covered depends on the issue, the measurements you approved, and whether the outfit has already shipped.' },
        { title: 'Cancellations and refunds', text: 'Custom-stitched outfits, personalised items and confirmed designer orders may not be cancellable or refundable. Each vendor has its own rules. The ones that apply to your order are written in your quote before you pay.' },
        { title: 'Events and travel', text: 'Venues, hotels, transport and yachts follow the booking terms of the provider. We share those terms with you before you confirm.' },
        { title: 'Shipping and customs', text: 'Shipping is priced by weight and destination and confirmed once your parcel is packed and weighed. Customs duty and import tax are set by your country and paid by the recipient.' },
        { title: 'Privacy', text: 'We use your details and pictures to prepare your quote and carry out your order. We share only what a designer, tailor, courier or vendor needs to do their part. Reference pictures can be opened only by our team. Message us at any time to have your details deleted.' },
      ],
    },
  })
  // Last, because a filled services table is what marks the database as seeded.
  for (const data of SERVICES) await payload.create({ collection: 'services', data })
}
