import { useState, type FormEvent } from 'react'
import { Link, useLoaderData, type LoaderFunctionArgs } from 'react-router-dom'
import { PageBanner } from '../components/layout/Layout'
import { ProductGrid } from '../components/product/ProductCard'
import { Button } from '../components/ui/Button'
import { ProductImage } from '../components/ui/ProductImage'
import { Select } from '../components/ui/Select'
import { CartIcon, HeartIcon, ShareIcon } from '../components/ui/icons'
import { useCart } from '../features/cart/cartContext'
import { useFavorites } from '../features/favorites/favoritesContext'
import { useToast } from '../features/toast/toastContext'
import { formatPrice } from '../lib/format'
import { getProductBySlug } from '../services/catalog'
import type { Product } from '../types/catalog'

const MAX_PER_ORDER = 10
const LOW_STOCK = 5

export const productLoader = ({ params }: LoaderFunctionArgs) => getProductBySlug(params.slug ?? '')

type Errors = { color?: string; size?: string }

const ProductDetails = ({ product }: { product: Product }) => {
  const { dispatch } = useCart()
  const { isFavorite, toggle } = useFavorites()
  const toast = useToast()

  const [color, setColor] = useState<string>()
  const [size, setSize] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [errors, setErrors] = useState<Errors>({})

  const soldOut = product.stock <= 0
  const favorite = isFavorite(product.id)
  const maxQty = Math.min(product.stock, MAX_PER_ORDER)
  // se so tem uma cor nao precisa escolher
  const needsColor = (product.colors?.length ?? 0) > 1

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const next: Errors = {}
    if (needsColor && !color) next.color = 'Escolha uma cor'
    if (product.sizes && !size) next.size = 'Escolha um tamanho'
    setErrors(next)
    if (Object.keys(next).length > 0) return

    dispatch({
      type: 'add',
      product,
      quantity,
      color: color ?? product.colors?.[0],
      size: size || undefined,
    })
    toast({ message: `${product.name} foi para o carrinho`, action: { label: 'Ver carrinho', to: '/carrinho' } })
  }

  const share = async () => {
    const url = window.location.href
    if (navigator.share) {
      try {
        await navigator.share({ title: product.name, url })
      } catch {
        // cancelou o share, nada a fazer
      }
      return
    }
    try {
      await navigator.clipboard.writeText(url)
      toast({ message: 'Link copiado' })
    } catch {
      toast({ message: 'Não foi possível copiar o link' })
    }
  }

  return (
    <div className="grid gap-10 md:grid-cols-2 md:gap-16">
      <ProductImage src={product.image} alt={product.name} eager className="aspect-square w-full bg-mist" />

      <form onSubmit={submit} noValidate className="flex flex-col">
        <div className="flex items-start justify-between gap-4">
          <h1 className="text-2xl font-semibold md:text-3xl">{product.name}</h1>
          <div className="flex shrink-0 gap-1 text-violet">
            <button type="button" onClick={share} aria-label="Compartilhar" className="rounded-full p-2 hover:bg-violet/10">
              <ShareIcon size={18} />
            </button>
            <button
              type="button"
              onClick={() => toggle(product.id)}
              aria-pressed={favorite}
              aria-label={favorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
              className={`rounded-full p-2 hover:bg-violet/10 ${favorite ? 'text-pink' : ''}`}
            >
              <HeartIcon size={18} filled={favorite} />
            </button>
          </div>
        </div>

        <p className="mt-1 text-sm">{product.description}</p>
        <p className="mt-2 font-display text-xl font-semibold">{formatPrice(product.price)}</p>
        {!soldOut && product.stock <= LOW_STOCK && (
          <p className="mt-1 text-xs font-semibold text-pink">Últimas {product.stock} unidades</p>
        )}

        {needsColor && (
          <fieldset className="mt-6" aria-describedby={errors.color ? 'color-error' : undefined}>
            <legend className="mb-2 text-sm font-semibold">Escolha a cor</legend>
            <div className="flex flex-wrap gap-4">
              {product.colors?.map((c) => (
                <label key={c} className="flex cursor-pointer items-center gap-2 text-sm">
                  <input
                    type="radio"
                    name="color"
                    value={c}
                    checked={color === c}
                    onChange={() => {
                      setColor(c)
                      setErrors((prev) => ({ ...prev, color: undefined }))
                    }}
                    className="size-4 accent-violet"
                  />
                  {c}
                </label>
              ))}
            </div>
            {errors.color && (
              <p id="color-error" className="mt-1 text-xs text-pink">
                {errors.color}
              </p>
            )}
          </fieldset>
        )}

        <div className="mt-6 flex flex-col items-start gap-3">
          <label className="sr-only" htmlFor="qty">
            Quantidade
          </label>
          <Select
            id="qty"
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            disabled={soldOut}
            className="w-44"
          >
            {Array.from({ length: Math.max(maxQty, 1) }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                Quantidade: {n}
              </option>
            ))}
          </Select>

          {product.sizes && (
            <>
              <label className="sr-only" htmlFor="size">
                Tamanho
              </label>
              <Select
                id="size"
                value={size}
                invalid={Boolean(errors.size)}
                aria-describedby={errors.size ? 'size-error' : undefined}
                onChange={(e) => {
                  setSize(e.target.value)
                  setErrors((prev) => ({ ...prev, size: undefined }))
                }}
                disabled={soldOut}
                className="w-44"
              >
                <option value="" disabled>
                  Tamanho
                </option>
                {product.sizes.map((s) => (
                  <option key={s} value={s}>
                    Tamanho: {s}
                  </option>
                ))}
              </Select>
              {errors.size && (
                <p id="size-error" className="-mt-2 text-xs text-pink">
                  {errors.size}
                </p>
              )}
            </>
          )}
        </div>

        <Button type="submit" disabled={soldOut} className="mt-6 self-start">
          <CartIcon size={16} />
          {soldOut ? 'Esgotado' : 'Adicionar ao carrinho'}
        </Button>

        <p className="mt-8 border-t border-line pt-6 text-sm leading-relaxed text-navy/80">{product.details}</p>
      </form>
    </div>
  )
}

export const ProductPage = () => {
  const { product, category, related } = useLoaderData<typeof productLoader>()

  return (
    <>
      <title>{`${product.name} | UseDev`}</title>
      <PageBanner />
      <div className="mx-auto max-w-6xl px-5 py-10 md:py-14">
        <nav aria-label="Trilha de navegação" className="mb-6 text-xs text-navy/70">
          <ol className="flex flex-wrap gap-1.5">
            <li>
              <Link to="/" className="hover:text-violet">
                Início
              </Link>{' '}
              /
            </li>
            {category && (
              <li>
                <Link to={`/categoria/${category.slug}`} className="hover:text-violet">
                  {category.name}
                </Link>{' '}
                /
              </li>
            )}
            <li aria-current="page" className="text-navy">
              {product.name}
            </li>
          </ol>
        </nav>

        <h2 className="mb-8 text-xl font-semibold md:text-2xl">Detalhes do Produto</h2>
        {/* key reseta o form quando troca de produto */}
        <ProductDetails key={product.id} product={product} />

        {related.length > 0 && (
          <section aria-labelledby="related" className="mt-16">
            <h2 id="related" className="mb-6 text-xl font-semibold">
              Você também pode gostar
            </h2>
            <ProductGrid products={related.slice(0, 4)} />
          </section>
        )}
      </div>
    </>
  )
}
