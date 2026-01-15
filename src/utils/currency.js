// Utility for formatting prices in Indian Rupees.
// Currently treats stored numeric prices as USD and converts to INR using a fixed rate.
// Adjust `USD_TO_INR_RATE` as needed or replace with a live FX lookup.

const USD_TO_INR_RATE = 82 // approximate conversion rate

export function toINR(amountUSD) {
  if (typeof amountUSD !== 'number') amountUSD = Number(amountUSD) || 0
  const inr = amountUSD * USD_TO_INR_RATE
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(inr)
}

export default toINR
