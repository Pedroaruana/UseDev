import { useEffect, useMemo, useReducer, type ReactNode } from 'react'
import { computeTotals, findCoupon } from '../../lib/pricing'
import { isRecord, readStorage, writeStorage } from '../../lib/storage'
import { CartContext } from './cartContext'
import {
  cartReducer,
  countItems,
  initialCartState,
  subtotalOf,
  type CartState,
} from './cartReducer'

const STORAGE_KEY = 'usedev:cart:v1'

const isCartState = (value: unknown): value is CartState =>
  isRecord(value) &&
  Array.isArray(value.items) &&
  value.items.every(
    (i) =>
      isRecord(i) &&
      typeof i.key === 'string' &&
      typeof i.price === 'number' &&
      typeof i.quantity === 'number' &&
      typeof i.stock === 'number',
  )

const init = (): CartState => ({ ...initialCartState, ...readStorage(STORAGE_KEY, isCartState) })

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(cartReducer, undefined, init)

  useEffect(() => writeStorage(STORAGE_KEY, state), [state])

  const value = useMemo(() => {
    const coupon = state.couponCode ? findCoupon(state.couponCode) : undefined
    return {
      state,
      dispatch,
      count: countItems(state.items),
      coupon,
      totals: computeTotals(subtotalOf(state.items), state.address?.uf ?? null, coupon),
    }
  }, [state])

  return <CartContext value={value}>{children}</CartContext>
}
