import type { Product } from '../../types/catalog'
import type { Address } from '../../services/cep'

export type CartItem = {
  key: string
  productId: string
  slug: string
  name: string
  description: string
  price: number
  image: string
  stock: number
  sizes?: string[]
  color?: string
  size?: string
  quantity: number
}

export type CartState = {
  items: CartItem[]
  couponCode: string | null
  address: Address | null
}

export type CartAction =
  | { type: 'add'; product: Product; quantity: number; color?: string; size?: string }
  | { type: 'setQuantity'; key: string; quantity: number }
  | { type: 'setSize'; key: string; size: string }
  | { type: 'remove'; key: string }
  | { type: 'setCoupon'; code: string | null }
  | { type: 'setAddress'; address: Address | null }
  | { type: 'clear' }

export const initialCartState: CartState = { items: [], couponCode: null, address: null }

export const itemKey = (productId: string, color?: string, size?: string) =>
  [productId, color ?? '-', size ?? '-'].join('|')

const clamp = (qty: number, stock: number) => Math.max(1, Math.min(Math.floor(qty), stock))

export const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case 'add': {
      const { product, color, size } = action
      if (product.stock <= 0 || action.quantity <= 0) return state
      const key = itemKey(product.id, color, size)
      const existing = state.items.find((i) => i.key === key)
      if (existing) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.key === key ? { ...i, quantity: clamp(i.quantity + action.quantity, i.stock) } : i,
          ),
        }
      }
      const item: CartItem = {
        key,
        productId: product.id,
        slug: product.slug,
        name: product.name,
        description: product.description,
        price: product.price,
        image: product.image,
        stock: product.stock,
        sizes: product.sizes,
        color,
        size,
        quantity: clamp(action.quantity, product.stock),
      }
      return { ...state, items: [...state.items, item] }
    }

    case 'setQuantity':
      return {
        ...state,
        items: state.items.map((i) =>
          i.key === action.key ? { ...i, quantity: clamp(action.quantity, i.stock) } : i,
        ),
      }

    case 'setSize': {
      const current = state.items.find((i) => i.key === action.key)
      if (!current || current.size === action.size) return state
      const key = itemKey(current.productId, current.color, action.size)
      const target = state.items.find((i) => i.key === key)
      // se ja tem esse tamanho no carrinho, junta tudo numa linha so
      if (target) {
        return {
          ...state,
          items: state.items
            .filter((i) => i.key !== current.key)
            .map((i) =>
              i.key === key ? { ...i, quantity: clamp(i.quantity + current.quantity, i.stock) } : i,
            ),
        }
      }
      return {
        ...state,
        items: state.items.map((i) => (i.key === current.key ? { ...i, key, size: action.size } : i)),
      }
    }

    case 'remove':
      return { ...state, items: state.items.filter((i) => i.key !== action.key) }

    case 'setCoupon':
      return { ...state, couponCode: action.code }

    case 'setAddress':
      return { ...state, address: action.address }

    case 'clear':
      return initialCartState
  }
}

export const countItems = (items: CartItem[]) => items.reduce((sum, i) => sum + i.quantity, 0)

export const subtotalOf = (items: CartItem[]) =>
  Math.round(items.reduce((sum, i) => sum + i.price * i.quantity, 0) * 100) / 100
