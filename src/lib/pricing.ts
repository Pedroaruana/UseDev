export const FREE_SHIPPING_FROM = 150

const SHIPPING_BY_REGION = {
  sudeste: 12,
  sul: 15,
  'centro-oeste': 18,
  nordeste: 22,
  norte: 28,
} as const

type Region = keyof typeof SHIPPING_BY_REGION

const REGION_BY_UF: Record<string, Region> = {
  SP: 'sudeste', RJ: 'sudeste', MG: 'sudeste', ES: 'sudeste',
  PR: 'sul', SC: 'sul', RS: 'sul',
  DF: 'centro-oeste', GO: 'centro-oeste', MT: 'centro-oeste', MS: 'centro-oeste',
  BA: 'nordeste', SE: 'nordeste', AL: 'nordeste', PE: 'nordeste', PB: 'nordeste',
  RN: 'nordeste', CE: 'nordeste', PI: 'nordeste', MA: 'nordeste',
  AM: 'norte', PA: 'norte', AC: 'norte', RO: 'norte', RR: 'norte', AP: 'norte', TO: 'norte',
}

const round = (value: number) => Math.round(value * 100) / 100

export const shippingFor = (uf: string, subtotal: number) => {
  const region = REGION_BY_UF[uf.toUpperCase()]
  if (!region) throw new Error(`UF desconhecida: ${uf}`)
  return subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_BY_REGION[region]
}

export type Coupon = {
  code: string
  label: string
  discountFor: (subtotal: number) => number
  freeShipping?: boolean
}

const COUPONS: Coupon[] = [
  { code: 'GEEK10', label: '10% off nos produtos', discountFor: (s) => round(s * 0.1) },
  {
    code: 'HELLOWORLD',
    label: 'R$ 15 off em compras a partir de R$ 60',
    discountFor: (s) => (s >= 60 ? 15 : 0),
  },
  { code: 'DEPLOYFREE', label: 'Frete grátis', discountFor: () => 0, freeShipping: true },
]

export const findCoupon = (code: string) =>
  COUPONS.find((c) => c.code === code.trim().toUpperCase())

export type Totals = {
  subtotal: number
  discount: number
  // null = cep ainda nao informado
  shipping: number | null
  total: number
}

export const computeTotals = (subtotal: number, uf: string | null, coupon?: Coupon): Totals => {
  const discount = coupon ? Math.min(coupon.discountFor(subtotal), subtotal) : 0
  const shipping = coupon?.freeShipping ? 0 : uf ? shippingFor(uf, subtotal) : null
  return { subtotal, discount, shipping, total: round(subtotal - discount + (shipping ?? 0)) }
}
