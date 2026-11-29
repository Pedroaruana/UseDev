import { useEffect, useRef, useState, type FormEvent, type RefObject } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, ButtonLink } from '../../components/ui/Button'
import { BagIcon } from '../../components/ui/icons'
import { formatPrice, plural } from '../../lib/format'
import { FREE_SHIPPING_FROM, findCoupon } from '../../lib/pricing'
import { formatCep, lookupCep } from '../../services/cep'
import { useCart } from './cartContext'

const inputClass =
  'min-w-0 flex-1 rounded-full border bg-white px-4 py-2 text-xs focus:ring-2 focus:ring-violet focus:outline-none'
const okClass = 'rounded-full bg-violet px-4 text-xs font-semibold text-white hover:bg-violet-deep disabled:opacity-60'
const labelClass = 'mb-2 block text-xs font-semibold'

const CouponForm = () => {
  const { state, dispatch, coupon } = useCart()
  const [code, setCode] = useState('')
  const [error, setError] = useState('')

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!code.trim()) return setError('Digite um cupom')
    const found = findCoupon(code)
    if (!found) return setError('Cupom inválido')
    setError('')
    setCode('')
    dispatch({ type: 'setCoupon', code: found.code })
  }

  if (coupon) {
    return (
      <div className="text-xs">
        <span className={labelClass}>Cupom de desconto</span>
        <p className="flex items-center justify-between gap-2 rounded-full bg-white px-4 py-2">
          <span>
            <strong className="font-display tracking-wide text-violet">{coupon.code}</strong> · {coupon.label}
          </span>
          <button
            type="button"
            onClick={() => dispatch({ type: 'setCoupon', code: null })}
            className="text-navy/60 underline hover:text-pink"
          >
            remover
          </button>
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={submit} noValidate>
      <label htmlFor="coupon" className={labelClass}>
        Cupom de desconto
      </label>
      <div className="flex gap-2">
        <input
          id="coupon"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Digite o cupom"
          autoComplete="off"
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={error ? 'coupon-error' : 'coupon-hint'}
          className={`${inputClass} uppercase placeholder:normal-case ${error ? 'border-pink' : 'border-navy/50'}`}
        />
        <button type="submit" className={okClass}>
          Ok
        </button>
      </div>
      {error ? (
        <p id="coupon-error" className="mt-1 text-xs text-pink">
          {error}
        </p>
      ) : (
        <p id="coupon-hint" className="mt-1 text-[11px] text-navy/60">
          {state.couponCode ? 'O cupom salvo expirou.' : 'Psst: tente GEEK10'}
        </p>
      )}
    </form>
  )
}

const ShippingForm = ({ inputRef }: { inputRef: RefObject<HTMLInputElement | null> }) => {
  const { state, dispatch } = useCart()
  const [cep, setCep] = useState(state.address?.cep ?? '')
  const [status, setStatus] = useState<'idle' | 'loading'>('idle')
  const [error, setError] = useState('')
  const controller = useRef<AbortController>(null)

  useEffect(() => () => controller.current?.abort(), [])

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    controller.current?.abort()
    controller.current = new AbortController()
    setStatus('loading')
    setError('')
    try {
      const address = await lookupCep(cep, controller.current.signal)
      dispatch({ type: 'setAddress', address })
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return
      dispatch({ type: 'setAddress', address: null })
      setError(err instanceof Error ? err.message : 'Erro ao calcular o frete')
    } finally {
      setStatus('idle')
    }
  }

  return (
    <form onSubmit={submit} noValidate>
      <label htmlFor="cep" className={labelClass}>
        Frete
      </label>
      <div className="flex gap-2">
        <input
          id="cep"
          ref={inputRef}
          value={cep}
          onChange={(e) => setCep(formatCep(e.target.value))}
          placeholder="Digite o CEP"
          inputMode="numeric"
          autoComplete="postal-code"
          aria-invalid={Boolean(error) || undefined}
          aria-describedby="cep-feedback"
          className={`${inputClass} ${error ? 'border-pink' : 'border-navy/50'}`}
        />
        <button type="submit" className={okClass} disabled={status === 'loading'}>
          {status === 'loading' ? '...' : 'Ok'}
        </button>
      </div>
      <p id="cep-feedback" aria-live="polite" className={`mt-1 text-[11px] ${error ? 'text-pink' : 'text-navy/60'}`}>
        {error ||
          (state.address
            ? `Entrega para ${state.address.city}/${state.address.uf}`
            : `Frete grátis acima de ${formatPrice(FREE_SHIPPING_FROM)}`)}
      </p>
    </form>
  )
}

export const CartSummary = () => {
  const { state, dispatch, count, totals } = useCart()
  const navigate = useNavigate()
  const cepRef = useRef<HTMLInputElement>(null)
  const [checkoutError, setCheckoutError] = useState('')

  const checkout = () => {
    if (totals.shipping === null) {
      setCheckoutError('Informe o CEP para calcular o frete')
      cepRef.current?.focus()
      return
    }
    const order = {
      id: `UD-${Date.now().toString(36).toUpperCase()}`,
      total: totals.total,
      count,
      address: state.address,
    }
    dispatch({ type: 'clear' })
    navigate('/pedido-confirmado', { state: order, replace: true })
  }

  const row = 'flex justify-between text-xs'

  return (
    <aside aria-labelledby="summary-title" className="flex flex-col gap-5 bg-mist p-5 lg:sticky lg:top-28">
      <h2 id="summary-title" className="font-sans text-sm font-semibold">
        Sumário
      </h2>
      <CouponForm />
      <ShippingForm inputRef={cepRef} />

      <dl className="space-y-2 border-t border-line pt-4">
        <div className={row}>
          <dt>{plural(count, 'produto', 'produtos')}</dt>
          <dd className="font-semibold">{formatPrice(totals.subtotal)}</dd>
        </div>
        {totals.discount > 0 && (
          <div className={`${row} text-violet`}>
            <dt>Desconto</dt>
            <dd className="font-semibold">- {formatPrice(totals.discount)}</dd>
          </div>
        )}
        <div className={row}>
          <dt>Frete</dt>
          <dd className="font-semibold">
            {totals.shipping === null ? 'a calcular' : totals.shipping === 0 ? 'Grátis' : formatPrice(totals.shipping)}
          </dd>
        </div>
        <div className="flex items-center justify-between pt-3 text-sm font-semibold text-violet">
          <dt className="flex items-center gap-2">
            <BagIcon size={16} /> Total:
          </dt>
          <dd className="font-display">{formatPrice(totals.total)}</dd>
        </div>
      </dl>

      <div className="flex flex-col gap-3">
        <ButtonLink to="/" variant="outline">
          Continuar comprando
        </ButtonLink>
        <Button onClick={checkout}>Ir para pagamento</Button>
        {checkoutError && totals.shipping === null && (
          <p role="alert" className="text-center text-xs text-pink">
            {checkoutError}
          </p>
        )}
      </div>
    </aside>
  )
}
