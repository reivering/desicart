export type Rate = { country: string; firstKg: number; extraKg: number }

export const LB_IN_KG = 0.45359237
export const MAX_KG = 70

/** Couriers bill in half-kilo steps with a one-kilo minimum. Rates are in PKR. */
export function estimateShipping(rate: Rate, kg: number): number | null {
  if (!Number.isFinite(kg) || kg <= 0 || kg > MAX_KG) return null
  // Rounding first stops 2.2 lb style conversions tipping into the next step on a floating point crumb.
  const billed = Math.max(1, Math.ceil(Math.round(kg * 1000) / 500) / 2)
  return Math.round(rate.firstKg + (billed - 1) * rate.extraKg)
}
