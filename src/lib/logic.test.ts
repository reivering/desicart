import assert from 'node:assert/strict'
import { test } from 'node:test'
import { FORMS, SERVICE_KEYS, validateInquiry, type Values } from './forms.ts'
import { estimateShipping } from './shipping.ts'

const contact: Values = {
  name: ['Ayesha Khan'], email: ['ayesha@example.com'], country: ['GB'], dial: ['GB'], phone: ['07700 900123'],
  notes: ['A red lehenga for the baraat, UK 10.'],
}
const minimum: Record<string, Values> = {
  gift: { direction: ['To someone in Pakistan'], recipientCity: ['Lahore'] },
  event: { city: ['Karachi'] },
  stay: { destination: ['Lahore'] },
}

test('every service accepts an inquiry with only its required answers', () => {
  for (const service of SERVICE_KEYS) {
    const { errors, inquiry } = validateInquiry({ ...contact, ...minimum[service], service: [service] })
    assert.deepEqual(errors, {}, service)
    assert.equal(inquiry?.whatsapp, '+447700900123')
  }
})

test('partner name is required only when the partner is shopping too, and a hidden answer is dropped', () => {
  const base = { ...contact, service: ['bridal'] }
  assert.ok(validateInquiry({ ...base, partnerShopping: ['Yes'] }).errors.partnerName)
  const no = validateInquiry({ ...base, partnerShopping: ['No'], partnerName: ['Typed, then changed to No'] })
  assert.deepEqual(no.inquiry?.answers.map((a) => a.answer), ['No'])
  const yes = validateInquiry({ ...base, partnerShopping: ['Yes'], partnerName: ['Bilal'] })
  assert.ok(yes.inquiry?.answers.some((a) => a.question === "Groom's full name" && a.answer === 'Bilal'))
})

test('bad input is refused', () => {
  const bad = (v: Values) => validateInquiry({ ...contact, service: ['bridal'], ...v }).errors
  assert.ok(validateInquiry({ ...contact, service: ['constructor'] }).errors.service)
  assert.ok(bad({ email: ['a@b.com\nBcc: x@y.com'] }).email)
  assert.ok(bad({ phone: ['123'] }).phone)
  assert.ok(bad({ preference: ['Something injected'] }).preference)
  assert.ok(bad({ weddingDate: ['soon'] }).weddingDate)
  assert.ok(bad({ heavyOutfits: ['0'] }).heavyOutfits)
  assert.ok(validateInquiry({ ...contact, service: ['stay'], destination: ['Lahore'], arrive: ['2027-03-10'], leave: ['2027-03-01'] }).errors.leave)
})

test('budget keeps its currency', () => {
  const { inquiry } = validateInquiry({ ...contact, service: ['other'], budget: ['2,000'], currency: ['GBP'] })
  assert.equal(inquiry?.answers[0].answer, '2,000 GBP')
})

test('field names never collide with the contact fields', () => {
  const reserved = [...Object.keys(contact), 'service', 'currency', 'images', 'token', 'website']
  for (const s of SERVICE_KEYS) for (const f of FORMS[s].fields) assert.ok(!reserved.includes(f.name), `${s}.${f.name}`)
})

test('shipping bills in half kilos with a one kilo minimum', () => {
  const rate = { country: 'GB', firstKg: 5000, extraKg: 2000 }
  assert.equal(estimateShipping(rate, 0.2), 5000)
  assert.equal(estimateShipping(rate, 1), 5000)
  assert.equal(estimateShipping(rate, 1.1), 6000)
  assert.equal(estimateShipping(rate, 1.5), 6000)
  assert.equal(estimateShipping(rate, 5), 13000)
  for (const kg of [0, -1, NaN, 71]) assert.equal(estimateShipping(rate, kg), null)
})
