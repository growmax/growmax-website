// Illustrative USD cents, limited to these two variants and fictional terms.
// Mirrors the verified quantity break and same-base, tier + best-offer rules.
// This educational example cannot write prices or create orders.
export function samplePrice(variant: number, qty: number, account: number) {
  const list = variant ? 14000 : 10000
  const rate = qty >= 10 ? (variant ? 12600 : 9000) : list
  const ordinary = qty * list,
    base = qty * rate
  const tier = account ? Math.round((base * 5) / 100) : 0
  const offer = Math.max(Math.round((base * 3) / 100), account === 2 ? Math.round((base * 8) / 100) : 0)
  return { ordinary, base, rate, tier, offer, total: base - tier - offer }
}
