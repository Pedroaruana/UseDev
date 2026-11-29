import type { ReactNode } from 'react'
import { NavLink, useLoaderData, type LoaderFunctionArgs } from 'react-router-dom'
import { PageBanner } from '../components/layout/Layout'
import { ProductGrid } from '../components/product/ProductCard'
import { ButtonLink } from '../components/ui/Button'
import { useFavorites } from '../features/favorites/favoritesContext'
import { plural } from '../lib/format'
import { getCatalog, getCategoryBySlug, searchProducts } from '../services/catalog'
import type { Product } from '../types/catalog'

type ListingProps = {
  title: string
  subtitle?: ReactNode
  products: Product[]
  empty: ReactNode
  aside?: ReactNode
}

const Listing = ({ title, subtitle, products, empty, aside }: ListingProps) => (
  <>
    <title>{`${title} | UseDev`}</title>
    <PageBanner />
    <div className="mx-auto max-w-6xl px-5 py-10 md:py-14">
      <h1 className="text-2xl font-semibold md:text-3xl">{title}</h1>
      {subtitle && <p className="mt-2 text-sm text-navy/70">{subtitle}</p>}
      {aside}
      <div className="mt-8">
        {products.length > 0 ? (
          <ProductGrid products={products} />
        ) : (
          <div className="py-10 text-center text-sm">
            {empty}
            <ButtonLink to="/" className="mt-6">
              Voltar para a loja
            </ButtonLink>
          </div>
        )}
      </div>
    </div>
  </>
)

export const categoryLoader = ({ params }: LoaderFunctionArgs) => getCategoryBySlug(params.slug ?? '')

export const CategoryPage = () => {
  const { category, categories, products } = useLoaderData<typeof categoryLoader>()
  return (
    <Listing
      title={category.name}
      subtitle={plural(products.length, 'produto', 'produtos')}
      products={products}
      empty={<p>Nenhum produto nessa categoria por enquanto.</p>}
      aside={
        <nav aria-label="Categorias" className="mt-6 flex flex-wrap gap-2">
          {categories.map((c) => (
            <NavLink
              key={c.slug}
              to={`/categoria/${c.slug}`}
              className={({ isActive }) =>
                `rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                  isActive ? 'border-violet bg-violet text-white' : 'border-navy/30 hover:border-violet hover:text-violet'
                }`
              }
            >
              {c.name}
            </NavLink>
          ))}
        </nav>
      }
    />
  )
}

export const searchLoader = async ({ request }: LoaderFunctionArgs) => {
  const query = new URL(request.url).searchParams.get('q')?.trim() ?? ''
  const { products } = await getCatalog()
  return { query, results: searchProducts(products, query) }
}

export const SearchPage = () => {
  const { query, results } = useLoaderData<typeof searchLoader>()
  return (
    <Listing
      title="Resultados da busca"
      subtitle={query ? `${plural(results.length, 'resultado', 'resultados')} para "${query}"` : undefined}
      products={results}
      empty={
        <p>
          {query ? (
            <>
              404: nada encontrado para <strong>"{query}"</strong>. Tente outro termo, como "caneca" ou "camiseta".
            </>
          ) : (
            'Digite algo na busca para encontrar produtos.'
          )}
        </p>
      }
    />
  )
}

export const favoritesLoader = () => getCatalog()

export const FavoritesPage = () => {
  const { products } = useLoaderData<typeof favoritesLoader>()
  const { ids } = useFavorites()
  const favorites = products.filter((p) => ids.includes(p.id))
  return (
    <Listing
      title="Favoritos"
      subtitle={favorites.length > 0 ? plural(favorites.length, 'produto salvo', 'produtos salvos') : undefined}
      products={favorites}
      empty={<p>Você ainda não favoritou nada. Toque no coração dos produtos para salvar aqui.</p>}
    />
  )
}
