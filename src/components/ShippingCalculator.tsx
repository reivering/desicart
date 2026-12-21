'use client'
import { useState } from 'react'
import { estimateShipping, LB_IN_KG, MAX_KG, type Rate } from '@/lib/shipping'

const PRESETS: [string, number][] = [['Casual suit', 0.8], ['Formal outfit', 2.5], ['Bridal outfit', 5]]
const money = (n: number, currency: string) =>
  new Intl.NumberFormat('en-GB', { style: 'currency', currency, currencyDisplay: 'code', maximumFractionDigits: 0 }).format(n)

export function ShippingCalculator({ rates, currencies, confirmed }: { rates: Rate[]; currencies: { code: string; pkr: number }[]; confirmed: boolean }) {
  const [country, setCountry] = useState(rates[0]?.country ?? '')
  const [weight, setWeight] = useState('2.5')
  const [unit, setUnit] = useState<'kg' | 'lb'>('kg')
  const [currency, setCurrency] = useState('GBP')

  const rate = rates.find((r) => r.country === country)
  const kg = Number(weight) * (unit === 'lb' ? LB_IN_KG : 1)
  const pkr = rate ? estimateShipping(rate, kg) : null
  const fx = currencies.find((c) => c.code === currency)
  const box = 'mt-1.5 h-12 border border-[#8a8a8a] bg-ink px-3 text-base text-paper hover:border-paper'
  const pick = `${box} field-select-light`

  return (
    <section id="shipping" aria-labelledby="shipping-title" className="bg-ink text-paper">
      <div className="wrap grid gap-10 py-14 lg:grid-cols-[4fr_8fr] lg:gap-16 lg:py-20">
        <div>
          <h2 id="shipping-title" className="h-section">What will shipping cost?</h2>
          <p className="mt-4 max-w-sm text-[#c9c9c9]">Estimate a parcel from Pakistan to your door.</p>
        </div>
        {rates.length ? (
          <div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-5 text-sm lg:grid-cols-4">
              <label className="col-span-2">Ship to
                <select id="ship-to" className={`${pick} w-full`} value={country} onChange={(e) => setCountry(e.target.value)}>
                  {rates.map((r) => <option key={r.country}>{r.country}</option>)}
                </select>
              </label>
              <div>
                <label htmlFor="ship-weight">Weight</label>
                <div className="flex">
                  <input id="ship-weight" inputMode="decimal" className={`${box} w-full min-w-0`} value={weight} onChange={(e) => setWeight(e.target.value.replace(',', '.'))} />
                  <select id="ship-unit" aria-label="Weight unit" className={`${pick} w-[4.25rem] shrink-0 border-l-0`} value={unit} onChange={(e) => setUnit(e.target.value as 'kg' | 'lb')}>
                    <option>kg</option><option>lb</option>
                  </select>
                </div>
              </div>
              <label>Show in
                <select id="ship-currency" className={`${pick} w-full`} value={currency} onChange={(e) => setCurrency(e.target.value)}>
                  {['PKR', ...currencies.map((c) => c.code)].map((c) => <option key={c}>{c}</option>)}
                </select>
              </label>
            </div>
            <div className="mt-3 flex flex-wrap gap-x-5 text-sm text-[#c9c9c9]">
              {PRESETS.map(([label, value]) => (
                <button key={label} type="button" className="min-h-11 underline underline-offset-4 hover:text-paper" onClick={() => { setWeight(String(value)); setUnit('kg') }}>
                  {label}, about {value} kg
                </button>
              ))}
            </div>
            <div aria-live="polite" className="mt-6 border-t border-[#4a4a4a] pt-6">
              {pkr === null ? (
                <p>{kg > MAX_KG ? `Parcels over ${MAX_KG} kg are quoted by our team. Send us a request.` : 'Enter a weight above zero to see an estimate.'}</p>
              ) : (
                <p className="font-serif text-[2rem] leading-tight tabular-nums lg:text-[2.75rem]">
                  {fx ? <>{money(pkr / fx.pkr, fx.code)} <span className="text-lg text-[#c9c9c9]">or {money(pkr, 'PKR')}</span></> : money(pkr, 'PKR')}
                </p>
              )}
              <p className="mt-3 max-w-2xl text-sm text-[#c9c9c9]">
                {!confirmed && <strong className="font-medium text-paper">These are sample rates. </strong>}
                The final cost is confirmed once your parcel is packed and weighed. Customs duty and import tax are charged by your country and paid by the recipient.
              </p>
            </div>
          </div>
        ) : (
          <p className="self-center">Send us a request with your country and we will quote the shipping for you.</p>
        )}
      </div>
    </section>
  )
}
