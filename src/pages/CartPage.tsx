import { PageBanner } from '../components/layout/Layout'
import { ButtonLink } from '../components/ui/Button'
import { InfoIcon } from '../components/ui/icons'
import { CartItemRow } from '../features/cart/CartItemRow'
import { CartSummary } from '../features/cart/CartSummary'
import { useCart } from '../features/cart/cartContext'

export const CartPage = () => {
  const { state } = useCart()
  const empty = state.items.length === 0

  return (
    <>
      <title>Carrinho | UseDev</title>
      <PageBanner />
      <div className="mx-auto max-w-6xl px-5 py-10 md:py-14">
        <h1 className="text-center text-2xl font-semibold md:text-3xl">Carrinho de Compras</h1>

        {empty ? (
          <div className="mx-auto mt-10 max-w-md text-center">
            <p className="font-display text-5xl font-bold text-violet/20" aria-hidden="true">
              [ ]
            </p>
            <p className="mt-4 text-sm">Seu carrinho está vazio. Bora resolver esse array?</p>
            <ButtonLink to="/" className="mt-6">
              Explorar produtos
            </ButtonLink>
          </div>
        ) : (
          <>
            <p className="mx-auto mt-5 mb-8 flex w-fit items-center gap-2 bg-mist px-4 py-2 text-xs">
              <InfoIcon size={16} className="shrink-0" />
              Atenção, os produtos no carrinho não ficam reservados. Finalize a compra para garantir! :)
            </p>
            <div className="grid items-start gap-5 lg:grid-cols-[1fr_320px]">
              <section aria-labelledby="items-title" className="bg-mist px-5 pt-5">
                <h2 id="items-title" className="font-sans text-sm font-semibold">
                  Detalhes da compra
                </h2>
                <ul>
                  {state.items.map((item) => (
                    <CartItemRow key={item.key} item={item} />
                  ))}
                </ul>
              </section>
              <CartSummary />
            </div>
          </>
        )}
      </div>
    </>
  )
}
