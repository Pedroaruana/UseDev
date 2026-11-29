import { Link } from 'react-router-dom'
import { ProductImage } from '../../components/ui/ProductImage'
import { QuantityStepper } from '../../components/ui/QuantityStepper'
import { Select } from '../../components/ui/Select'
import { TrashIcon } from '../../components/ui/icons'
import { formatPrice } from '../../lib/format'
import { useCart } from './cartContext'
import type { CartItem } from './cartReducer'

const MAX_PER_ORDER = 10

const fieldLabel = 'mb-1 block text-[10px] font-semibold text-navy/80'

export const CartItemRow = ({ item }: { item: CartItem }) => {
  const { dispatch } = useCart()
  const sizeId = `size-${item.key}`

  return (
    <li className="grid grid-cols-[72px_1fr_auto] gap-x-4 gap-y-3 border-b border-line py-5 last:border-0 sm:grid-cols-[88px_1.6fr_0.7fr_1fr_0.8fr_auto] sm:items-center">
      <Link to={`/produto/${item.slug}`} tabIndex={-1} aria-hidden="true" className="row-span-2 sm:row-span-1">
        <ProductImage src={item.image} alt={item.name} className="aspect-square w-full bg-white" />
      </Link>

      <div className="min-w-0">
        <Link to={`/produto/${item.slug}`} className="text-sm font-semibold hover:text-violet">
          {item.name}
        </Link>
        <p className="text-xs text-navy/70">{item.description}</p>
        {item.color && <p className="text-xs text-navy/70">Cor: {item.color}</p>}
      </div>

      <p className="col-start-3 row-start-1 text-sm font-semibold sm:col-start-auto sm:row-start-auto">
        {formatPrice(item.price)}
      </p>

      <div className="col-span-2 col-start-2 flex items-end gap-6 sm:col-span-1 sm:col-start-auto sm:contents">
        <div>
          <span className={fieldLabel} aria-hidden="true">
            Quantidade:
          </span>
          <QuantityStepper
            label={`Quantidade de ${item.name}`}
            value={item.quantity}
            max={Math.min(item.stock, MAX_PER_ORDER)}
            onChange={(quantity) => dispatch({ type: 'setQuantity', key: item.key, quantity })}
          />
        </div>

        <div>
          {item.sizes ? (
            <>
              <label htmlFor={sizeId} className={fieldLabel}>
                Tamanho:
              </label>
              <Select
                id={sizeId}
                compact
                value={item.size}
                onChange={(e) => dispatch({ type: 'setSize', key: item.key, size: e.target.value })}
              >
                {item.sizes.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </Select>
            </>
          ) : (
            <span className={fieldLabel}>Tamanho único</span>
          )}
        </div>

        <button
          type="button"
          onClick={() => dispatch({ type: 'remove', key: item.key })}
          className="ml-auto flex flex-col items-center text-[10px] text-navy/80 hover:text-pink sm:ml-0"
          aria-label={`Excluir ${item.name} do carrinho`}
        >
          <span aria-hidden="true">Excluir</span>
          <TrashIcon size={16} />
        </button>
      </div>
    </li>
  )
}
