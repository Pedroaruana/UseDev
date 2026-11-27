import { formatCep, sanitizeCep } from '../services/cep'
import { computeTotals, findCoupon, shippingFor } from './pricing'

describe('frete', () => {
  it('cobra por região', () => {
    expect(shippingFor('SP', 50)).toBe(12)
    expect(shippingFor('am', 50)).toBe(28)
  })

  it('é grátis a partir de R$ 150', () => {
    expect(shippingFor('BA', 150)).toBe(0)
  })

  it('rejeita UF inexistente', () => {
    expect(() => shippingFor('XX', 10)).toThrow()
  })
})

describe('cupons', () => {
  it('encontra cupom sem diferenciar caixa nem espaços', () => {
    expect(findCoupon('  geek10 ')?.code).toBe('GEEK10')
    expect(findCoupon('NOPE')).toBeUndefined()
  })

  it('aplica percentual sobre o subtotal', () => {
    expect(computeTotals(100, 'SP', findCoupon('GEEK10'))).toEqual({
      subtotal: 100,
      discount: 10,
      shipping: 12,
      total: 102,
    })
  })

  it('cupom de valor fixo respeita o mínimo', () => {
    expect(computeTotals(50, null, findCoupon('HELLOWORLD')).discount).toBe(0)
    expect(computeTotals(60, null, findCoupon('HELLOWORLD')).discount).toBe(15)
  })

  it('frete grátis vale mesmo sem CEP', () => {
    expect(computeTotals(40, null, findCoupon('DEPLOYFREE')).shipping).toBe(0)
  })

  it('sem CEP o frete fica pendente', () => {
    expect(computeTotals(40, null)).toMatchObject({ shipping: null, total: 40 })
  })
})

describe('CEP', () => {
  it('limpa e formata', () => {
    expect(sanitizeCep('01310-100abc9')).toBe('01310100')
    expect(formatCep('01310100')).toBe('01310-100')
    expect(formatCep('0131')).toBe('0131')
  })
})
