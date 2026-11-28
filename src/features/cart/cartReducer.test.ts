import type { Product } from '../../types/catalog'
import { cartReducer, countItems, initialCartState, subtotalOf, type CartState } from './cartReducer'

const shirt: Product = {
  id: 'p1',
  slug: 'camiseta-capy',
  name: 'Camiseta Capy',
  description: 'Camiseta 100% algodão.',
  details: '',
  price: 28,
  category: 'roupas',
  image: '',
  colors: ['Bege', 'Cinza'],
  sizes: ['P', 'M', 'G'],
  stock: 5,
}

const add = (state: CartState, quantity: number, size = 'M', color = 'Bege') =>
  cartReducer(state, { type: 'add', product: shirt, quantity, size, color })

describe('cartReducer', () => {
  it('junta itens com mesma variação na mesma linha', () => {
    const state = add(add(initialCartState, 1), 2)
    expect(state.items).toHaveLength(1)
    expect(state.items[0].quantity).toBe(3)
  })

  it('separa variações diferentes em linhas próprias', () => {
    const state = add(add(initialCartState, 1, 'M'), 1, 'G')
    expect(state.items).toHaveLength(2)
  })

  it('nunca passa do estoque nem fica abaixo de 1', () => {
    let state = add(initialCartState, 10)
    expect(state.items[0].quantity).toBe(5)
    state = cartReducer(state, { type: 'setQuantity', key: state.items[0].key, quantity: 0 })
    expect(state.items[0].quantity).toBe(1)
  })

  it('ignora produto esgotado', () => {
    const state = cartReducer(initialCartState, {
      type: 'add',
      product: { ...shirt, stock: 0 },
      quantity: 1,
    })
    expect(state.items).toHaveLength(0)
  })

  it('trocar tamanho para um já existente funde as linhas', () => {
    let state = add(add(initialCartState, 1, 'M'), 2, 'G')
    const medium = state.items.find((i) => i.size === 'M')!
    state = cartReducer(state, { type: 'setSize', key: medium.key, size: 'G' })
    expect(state.items).toHaveLength(1)
    expect(state.items[0]).toMatchObject({ size: 'G', quantity: 3 })
  })

  it('trocar tamanho atualiza a chave da linha', () => {
    let state = add(initialCartState, 1, 'M')
    state = cartReducer(state, { type: 'setSize', key: state.items[0].key, size: 'P' })
    expect(state.items[0].key).toBe('p1|Bege|P')
  })

  it('calcula contagem e subtotal', () => {
    const state = add(add(initialCartState, 2, 'M'), 1, 'G')
    expect(countItems(state.items)).toBe(3)
    expect(subtotalOf(state.items)).toBe(84)
  })
})
