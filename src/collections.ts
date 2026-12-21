import type { CollectionConfig, Field, GlobalConfig } from 'payload'
import { FORMS, IMAGE_TYPES, SERVICE_KEYS } from './lib/forms.ts'

const anyone = () => true
const nobody = () => false
const serviceOptions = SERVICE_KEYS.map((value) => ({ label: FORMS[value].label, value }))

const titleAndText = (name: string, label: string, titleLabel = 'Title'): Field => ({
  name,
  label,
  type: 'array',
  fields: [
    { name: 'title', label: titleLabel, type: 'text', required: true },
    { name: 'text', type: 'textarea', required: true },
  ],
})

const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Team member', plural: 'Team' },
  admin: { useAsTitle: 'email', group: 'Admin' },
  auth: { maxLoginAttempts: 8, lockTime: 10 * 60 * 1000 },
  fields: [{ name: 'name', type: 'text' }],
}

const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Website photo', plural: 'Website photos' },
  admin: { group: 'Website' },
  access: { read: anyone },
  upload: {
    staticDir: 'data/media',
    mimeTypes: IMAGE_TYPES,
    resizeOptions: { width: 2400, withoutEnlargement: true },
  },
  fields: [{ name: 'alt', label: 'Describe the photo', type: 'text', required: true, admin: { description: 'Read aloud to blind visitors, and used by Google.' } }],
}

/** Pictures customers send with a request. Only the signed-in team can open them. */
const InquiryFiles: CollectionConfig = {
  slug: 'inquiry-files',
  labels: { singular: 'Customer picture', plural: 'Customer pictures' },
  admin: { group: 'Requests', hidden: true },
  access: { create: nobody, update: nobody },
  upload: {
    staticDir: 'data/inquiry-files',
    mimeTypes: IMAGE_TYPES,
    resizeOptions: { width: 2400, withoutEnlargement: true },
    formatOptions: { format: 'webp', options: { quality: 85 } },
  },
  fields: [],
}

const Inquiries: CollectionConfig = {
  slug: 'inquiries',
  labels: { singular: 'Request', plural: 'Requests' },
  admin: { group: 'Requests', useAsTitle: 'ref', defaultColumns: ['ref', 'service', 'name', 'country', 'status', 'createdAt'] },
  defaultSort: '-createdAt',
  access: { create: nobody },
  fields: [
    { name: 'status', type: 'select', required: true, defaultValue: 'new', options: ['new', 'in conversation', 'quoted', 'confirmed', 'completed', 'closed'], admin: { position: 'sidebar' } },
    { name: 'ref', label: 'Reference', type: 'text', required: true, unique: true, admin: { readOnly: true, position: 'sidebar' } },
    { name: 'token', type: 'text', required: true, unique: true, admin: { hidden: true } },
    { name: 'service', type: 'select', required: true, options: serviceOptions, admin: { readOnly: true } },
    {
      type: 'row',
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'whatsapp', label: 'WhatsApp', type: 'text', required: true },
        { name: 'email', type: 'text', required: true },
        { name: 'country', type: 'text', required: true },
      ],
    },
    { name: 'notes', label: 'What they asked for', type: 'textarea', required: true, admin: { readOnly: true } },
    {
      name: 'answers',
      type: 'array',
      admin: { readOnly: true },
      fields: [{ type: 'row', fields: [{ name: 'question', type: 'text' }, { name: 'answer', type: 'text' }] }],
    },
    { name: 'images', label: 'Reference pictures', type: 'upload', relationTo: 'inquiry-files', hasMany: true, admin: { readOnly: true } },
    { name: 'teamNotes', label: 'Team notes (private)', type: 'textarea' },
  ],
}

const Services: CollectionConfig = {
  slug: 'services',
  labels: { singular: 'Service page', plural: 'Service pages' },
  admin: { group: 'Website', useAsTitle: 'title', defaultColumns: ['title', 'summary', 'updatedAt'] },
  // The set of pages is fixed in code. The team edits their contents.
  access: { read: anyone, create: nobody, delete: nobody },
  fields: [
    { name: 'slug', type: 'text', required: true, unique: true, admin: { readOnly: true, position: 'sidebar' } },
    { name: 'form', label: 'Opens this request form', type: 'select', required: true, options: serviceOptions, admin: { readOnly: true, position: 'sidebar' } },
    { name: 'title', type: 'text', required: true },
    { name: 'heading', type: 'text', required: true },
    { name: 'intro', type: 'textarea', required: true },
    { name: 'summary', label: 'One line for the service card', type: 'text', required: true },
    { name: 'photo', label: 'Main photo', type: 'upload', relationTo: 'media', admin: { description: 'Leave empty to keep the current photo. Portrait photos work best.' } },
    {
      name: 'groups',
      label: "What's included",
      type: 'array',
      required: true,
      fields: [
        { name: 'anchor', type: 'select', options: ['event', 'stay'], admin: { readOnly: true, condition: (_, s) => Boolean(s?.anchor) } },
        { name: 'title', type: 'text', required: true },
        { name: 'text', type: 'textarea', required: true },
        titleAndText('items', 'Items'),
      ],
    },
    titleAndText('steps', 'How it works'),
    titleAndText('faqs', 'Questions', 'Question'),
    { name: 'gallery', type: 'upload', relationTo: 'media', hasMany: true, admin: { description: 'Leave empty to keep the current photos.' } },
    { name: 'galleryIsOurs', label: 'These are photos of our own completed orders', type: 'checkbox', defaultValue: false, admin: { description: 'When this is off, the page tells visitors the photos are inspiration.' } },
  ],
}

const Testimonials: CollectionConfig = {
  slug: 'testimonials',
  labels: { singular: 'Client review', plural: 'Client reviews' },
  admin: { group: 'Website', useAsTitle: 'name', defaultColumns: ['name', 'country', 'service', 'approved'] },
  access: { read: ({ req }) => (req.user ? true : { approved: { equals: true } }) },
  fields: [
    { name: 'quote', type: 'textarea', required: true },
    { type: 'row', fields: [{ name: 'name', type: 'text', required: true }, { name: 'country', type: 'text', required: true }] },
    { name: 'service', type: 'select', required: true, options: serviceOptions },
    { name: 'photo', type: 'upload', relationTo: 'media' },
    { name: 'approved', label: 'The client agreed to this being published', type: 'checkbox', defaultValue: false, admin: { description: 'The review stays hidden from the website until this is ticked.' } },
  ],
}

const Settings: GlobalConfig = {
  slug: 'settings',
  label: 'Contact details and announcement',
  admin: { group: 'Website' },
  access: { read: anyone },
  fields: [
    { name: 'announcement', label: 'Line at the very top of the site', type: 'text' },
    { name: 'whatsapp', label: 'WhatsApp number', type: 'text', admin: { description: 'With country code, for example +92 300 1234567. Until this is filled in, chat buttons open Instagram messages.' } },
    { name: 'email', label: 'Public email address', type: 'text' },
    { name: 'instagram', label: 'Instagram username', type: 'text', required: true, defaultValue: 'the.desicart' },
    { name: 'heroLeft', label: 'Homepage photo, left', type: 'upload', relationTo: 'media' },
    { name: 'heroRight', label: 'Homepage photo, right', type: 'upload', relationTo: 'media' },
  ],
}

const Shipping: GlobalConfig = {
  slug: 'shipping',
  label: 'Shipping calculator',
  admin: { group: 'Website' },
  access: { read: anyone },
  fields: [
    { name: 'confirmed', label: 'These are our real courier rates', type: 'checkbox', defaultValue: false, admin: { description: 'Until this is ticked, the calculator tells visitors the figures are sample rates.' } },
    {
      name: 'rates',
      label: 'Rates from Pakistan, in PKR',
      type: 'array',
      fields: [{
        type: 'row',
        fields: [
          { name: 'country', type: 'text', required: true },
          { name: 'firstKg', label: 'First kilo', type: 'number', required: true, min: 0 },
          { name: 'extraKg', label: 'Each extra kilo', type: 'number', required: true, min: 0 },
        ],
      }],
    },
    {
      name: 'currencies',
      label: 'Exchange rates',
      type: 'array',
      fields: [{
        type: 'row',
        fields: [
          { name: 'code', type: 'text', required: true },
          { name: 'pkr', label: 'PKR for one unit', type: 'number', required: true, min: 0.0001 },
        ],
      }],
    },
  ],
}

const Policies: GlobalConfig = {
  slug: 'policies',
  label: 'Policies',
  admin: { group: 'Website' },
  access: { read: anyone },
  fields: [
    { name: 'confirmed', label: 'These policies are final', type: 'checkbox', defaultValue: false, admin: { description: 'Until this is ticked, the page says that the terms on a written quote come first.' } },
    titleAndText('sections', 'Sections'),
  ],
}

export const collections = [Inquiries, InquiryFiles, Services, Testimonials, Media, Users]
export const globals = [Settings, Shipping, Policies]
