import { createContext, useContext, type Dispatch } from 'react'
import type { Coupon, Totals } from '../../lib/pricing'
import type { CartAction, CartState } from './cartReducer'

export type CartContextValue = {
  state: CartState
  dispatch: Dispatch<CartAction>
  count: number
  coupon: Coupon | undefined
  totals: Totals
}

export const CartContext = createContext<CartContextValue | null>(null)

export const useCart = () => {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart precisa estar dentro de <CartProvider>')
  return ctx
}
