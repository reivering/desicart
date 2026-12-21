import { countryByCode } from './countries.ts'

export const CURRENCIES = ['PKR', 'USD', 'GBP', 'CAD', 'AUD', 'AED', 'MYR'] as const

export type Field = {
  name: string
  label: string
  type: 'text' | 'date' | 'number' | 'choice' | 'multi' | 'budget'
  options?: string[]
  required?: boolean
  hint?: string
  /** Only asked when another answer has this value. */
  when?: [field: string, value: string]
}

export type FormSpec = {
  label: string
  /** Completes "I need …" on the homepage. */
  need: string
  fields: Field[]
  notesLabel: string
  notesHint: string
}

const budget: Field = { name: 'budget', label: 'Estimated budget', type: 'budget', hint: 'A rough figure is fine.' }

export const FORMS = {
  bridal: {
    label: 'Bridal Shopping',
    need: 'a bridal outfit',
    fields: [
      { name: 'weddingDate', label: 'Wedding date', type: 'date' },
      budget,
      { name: 'preference', label: 'Where should we look?', type: 'choice', options: ['Established designers', 'Non-designer and local boutiques', 'A mix of both'] },
      { name: 'designers', label: 'Preferred designers', type: 'text' },
      { name: 'heavyOutfits', label: 'Number of heavy outfits', type: 'number' },
      { name: 'partnerShopping', label: 'Is the groom also shopping through The DesiCart?', type: 'choice', options: ['Yes', 'No'] },
      { name: 'partnerName', label: "Groom's full name", type: 'text', required: true, when: ['partnerShopping', 'Yes'], hint: 'So we can coordinate both wardrobes.' },
    ],
    notesLabel: 'Tell us about the outfits',
    notesHint: 'For example: a deep red lehenga for the baraat and something lighter for the walima. My size is UK 10.',
  },
  groom: {
    label: 'Groom Shopping',
    need: "a groom's outfit",
    fields: [
      { name: 'weddingDate', label: 'Wedding date', type: 'date' },
      budget,
      { name: 'outfits', label: 'What do you need?', type: 'multi', options: ['Sherwani', 'Waistcoat', 'Kurta', 'Turban or kulla', 'Khussa or footwear', 'Accessories', 'Full wardrobe'] },
      { name: 'designers', label: 'Preferred designers', type: 'text' },
      { name: 'partnerShopping', label: 'Is the bride also shopping through The DesiCart?', type: 'choice', options: ['Yes', 'No'] },
      { name: 'partnerName', label: "Bride's full name", type: 'text', required: true, when: ['partnerShopping', 'Yes'], hint: 'So we can coordinate both wardrobes.' },
    ],
    notesLabel: 'Tell us about the outfits',
    notesHint: 'For example: an ivory sherwani for the baraat with a maroon shawl. Chest 40, height 5ft 11.',
  },
  personal: {
    label: 'Personal Shopping',
    need: 'clothes from Pakistan',
    fields: [
      { name: 'requestType', label: 'What is it for?', type: 'choice', options: ['Personal or everyday', 'Occasion or formal', 'Custom stitching', 'Boutique or reseller, in bulk'] },
      { name: 'stitching', label: 'How should it arrive?', type: 'choice', options: ['Unstitched', 'Ready to wear', 'Custom stitched'] },
      { name: 'size', label: 'Size', type: 'text', hint: 'Your usual size and country, such as UK 12.' },
      budget,
    ],
    notesLabel: 'What are you looking for?',
    notesHint: 'Name the brand, product or market if you know it, or describe what you like.',
  },
  gift: {
    label: 'Send a Gift',
    need: 'to send a gift',
    fields: [
      { name: 'direction', label: 'Where is it going?', type: 'choice', options: ['To someone in Pakistan', 'From Pakistan to another country'], required: true },
      { name: 'recipientCity', label: "Recipient's city", type: 'text', required: true },
      { name: 'recipientCountry', label: "Recipient's country", type: 'text', required: true, when: ['direction', 'From Pakistan to another country'] },
      { name: 'occasion', label: 'Occasion', type: 'choice', options: ['Wedding', 'Birthday', 'Eid', 'Anniversary', 'Family', 'Other'] },
      { name: 'deliveryDate', label: 'Deliver by', type: 'date' },
      budget,
    ],
    notesLabel: 'What would they like?',
    notesHint: 'For example: flowers, mithai and a perfume for my mother, with a handwritten note.',
  },
  decor: {
    label: 'Décor',
    need: 'décor for an occasion',
    fields: [
      { name: 'category', label: 'Kind of décor', type: 'choice', options: ['Birthday', 'Mehndi or mayun', 'Home', 'Eid or festive', 'Rugs and carpets', 'Custom sourcing'] },
      { name: 'occasion', label: 'Occasion', type: 'text' },
      { name: 'requiredDate', label: 'Needed by', type: 'date' },
      { name: 'deliveryPlace', label: 'Delivery city and country', type: 'text' },
      budget,
    ],
    notesLabel: 'Describe the look',
    notesHint: 'Colours, sizes, quantities, and the room or venue it is for.',
  },
  event: {
    label: 'Event Planning',
    need: 'an event planned in Pakistan',
    fields: [
      { name: 'scope', label: 'What should we arrange?', type: 'choice', options: ['The event only', 'The event and our stay'] },
      { name: 'eventType', label: 'Type of event', type: 'choice', options: ['Wedding', 'Mehndi or dholki', 'Engagement', 'Bridal shower', 'Birthday', 'Proposal', 'Private dinner', 'Family gathering', 'Other'] },
      { name: 'eventDate', label: 'Event date', type: 'date' },
      { name: 'city', label: 'City in Pakistan', type: 'text', required: true },
      { name: 'guests', label: 'Number of guests', type: 'number' },
      { name: 'travellingFrom', label: 'Country you are travelling from', type: 'text' },
      budget,
    ],
    notesLabel: 'Tell us about the event',
    notesHint: 'Venue ideas, catering, photography, makeup, outfits, and anything already booked.',
  },
  stay: {
    label: 'Stay in Pakistan',
    need: 'a place to stay in Pakistan',
    fields: [
      { name: 'arrive', label: 'Arriving', type: 'date' },
      { name: 'leave', label: 'Leaving', type: 'date' },
      { name: 'destination', label: 'City or cities', type: 'text', required: true },
      { name: 'guests', label: 'Number of guests', type: 'number' },
      { name: 'arrangements', label: 'What should we arrange?', type: 'multi', options: ['Hotel or private stay', 'Airport transfer', 'Car and driver', 'Itinerary and sightseeing', 'On-ground help'] },
      budget,
    ],
    notesLabel: 'Tell us about the trip',
    notesHint: 'Who is travelling, the area you prefer, and anything you would like to see.',
  },
  yacht: {
    label: 'Yacht & Private Experiences',
    need: 'a yacht for an occasion',
    fields: [
      { name: 'date', label: 'Preferred date', type: 'date' },
      { name: 'occasion', label: 'Occasion', type: 'choice', options: ['Birthday', 'Proposal', 'Family gathering', 'Photoshoot', 'Private celebration'] },
      { name: 'guests', label: 'Number of guests', type: 'number' },
      budget,
    ],
    notesLabel: 'Describe the day you have in mind',
    notesHint: 'Food, décor, photography, timing, and any other requirements.',
  },
  other: {
    label: 'Something else',
    need: 'something else',
    fields: [budget],
    notesLabel: 'What do you need from Pakistan?',
    notesHint: 'Describe it in your own words. We will tell you if we can arrange it.',
  },
} satisfies Record<string, FormSpec>

export type ServiceKey = keyof typeof FORMS
export const SERVICE_KEYS = Object.keys(FORMS) as ServiceKey[]
export const isServiceKey = (v: unknown): v is ServiceKey => typeof v === 'string' && Object.hasOwn(FORMS, v)

export const MAX_IMAGES = 10
export const MAX_IMAGE_BYTES = 10 * 1024 * 1024
export const IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp']

/** Raw form values. Multi-select fields hold several values, everything else holds one. */
export type Values = Record<string, string[]>

export const isAsked = (field: Field, values: Values) => !field.when || values[field.when[0]]?.[0] === field.when[1]

export type Inquiry = {
  service: ServiceKey
  name: string
  email: string
  whatsapp: string
  country: string
  notes: string
  answers: { question: string; answer: string }[]
}

const isDate = (v: string) => /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v))

/** The browser and the server both run this, so they can never disagree about what is valid. */
export function validateInquiry(values: Values): { errors: Record<string, string>; inquiry?: Inquiry } {
  const errors: Record<string, string> = {}
  const get = (k: string) => (values[k]?.[0] ?? '').trim()

  const service = get('service')
  if (!isServiceKey(service)) return { errors: { service: 'Choose a service to continue.' } }

  const answers: Inquiry['answers'] = []
  for (const field of FORMS[service].fields as Field[]) {
    if (!isAsked(field, values)) continue
    const picked = (values[field.name] ?? []).map((v) => v.trim()).filter(Boolean)
    if (!picked.length) {
      if (field.required) errors[field.name] = field.type === 'choice' ? 'Choose one of these.' : `Enter the ${lowerFirst(field.label)}.`
      continue
    }
    if (field.options && picked.some((v) => !field.options!.includes(v))) errors[field.name] = 'Choose one of the options shown.'
    else if (field.type === 'date' && !isDate(picked[0])) errors[field.name] = 'Enter a full date.'
    else if (field.type === 'number' && !/^[1-9]\d{0,5}$/.test(picked[0])) errors[field.name] = 'Enter a whole number, 1 or more.'
    else if (picked.some((v) => v.length > 200)) errors[field.name] = 'Keep this under 200 characters.'
    const currency = get('currency')
    const suffix = field.type === 'budget' && (CURRENCIES as readonly string[]).includes(currency) ? ` ${currency}` : ''
    answers.push({ question: field.label, answer: (field.type === 'multi' ? picked.join(', ') : picked[0]) + suffix })
  }
  if (service === 'stay' && isDate(get('arrive')) && isDate(get('leave')) && get('leave') < get('arrive')) errors.leave = 'This is before the arrival date.'

  const name = get('name')
  const email = get('email')
  const notes = get('notes')
  const country = countryByCode(get('country'))
  const dial = countryByCode(get('dial'))
  // People often type the leading 0 of their local number, which is not part of the international form.
  const digits = get('phone').replace(/\D/g, '').replace(/^0+/, '')

  if (!name || name.length > 120) errors.name = 'Enter your full name.'
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]{2,}$/.test(email) || email.length > 200) errors.email = 'Enter an email address like name@example.com.'
  if (!country) errors.country = 'Choose the country you live in.'
  if (!dial || digits.length < 6 || digits.length + dial.dial.length > 15) errors.phone = 'Enter your WhatsApp number without the country code.'
  if (notes.length < 10) errors.notes = 'Add a sentence or two so we can quote properly.'
  else if (notes.length > 5000) errors.notes = 'Keep this under 5,000 characters.'

  if (Object.keys(errors).length) return { errors }
  return { errors, inquiry: { service, name, email, whatsapp: `+${dial!.dial}${digits}`, country: country!.name, notes, answers } }
}

const lowerFirst = (s: string) => s[0].toLowerCase() + s.slice(1)
