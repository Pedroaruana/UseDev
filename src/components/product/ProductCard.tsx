import { Link } from 'react-router-dom'
import { useFavorites } from '../../features/favorites/favoritesContext'
import { formatPrice } from '../../lib/format'
import type { Product } from '../../types/catalog'
import { ProductImage } from '../ui/ProductImage'
import { HeartIcon } from '../ui/icons'

export const ProductCard = ({ product }: { product: Product }) => {
  const { isFavorite, toggle } = useFavorites()
  const favorite = isFavorite(product.id)
  const soldOut = product.stock <= 0

  return (
    <article className="group relative flex w-full flex-col overflow-hidden bg-mist shadow-[0_4px_16px_-6px_rgb(123_47_247/0.25)] transition-shadow hover:shadow-[0_8px_24px_-6px_rgb(123_47_247/0.45)]">
      <div className="relative aspect-square overflow-hidden bg-white">
        <ProductImage
          src={product.image}
          alt={product.name}
          className="size-full transition-transform duration-300 group-hover:scale-105"
        />
        {soldOut && (
          <span className="absolute top-3 left-3 bg-night px-2 py-1 font-display text-[10px] tracking-wider text-lime uppercase">
            Esgotado
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1 px-4 pt-3 pb-4">
        <h3 className="text-sm font-semibold">
          {/* after:inset-0 deixa o card todo clicavel */}
          <Link to={`/produto/${product.slug}`} className="after:absolute after:inset-0">
            {product.name}
          </Link>
        </h3>
        <p className="font-display text-sm font-semibold">{formatPrice(product.price)}</p>
      </div>

      <button
        type="button"
        onClick={() => toggle(product.id)}
        aria-pressed={favorite}
        aria-label={favorite ? `Remover ${product.name} dos favoritos` : `Favoritar ${product.name}`}
        className={`absolute top-2 right-2 z-10 grid size-9 place-items-center rounded-full bg-white/90 transition ${
          favorite ? 'text-pink' : 'text-navy/70 opacity-100 hover:text-pink md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100'
        }`}
      >
        <HeartIcon size={18} filled={favorite} />
      </button>
    </article>
  )
}

export const ProductGrid = ({ products }: { products: Product[] }) => (
  <ul className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
    {products.map((p) => (
      <li key={p.id} className="flex">
        <ProductCard product={p} />
      </li>
    ))}
  </ul>
)
