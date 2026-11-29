import { useLoaderData } from 'react-router-dom'
import { CategoryGrid } from '../components/product/CategoryGrid'
import { ProductGrid } from '../components/product/ProductCard'
import { ProductImage } from '../components/ui/ProductImage'
import { getCatalog } from '../services/catalog'

// aparece no lugar da foto do banner se ela nao carregar
const ControllerGlyphs = () => (
  <svg viewBox="0 0 120 120" className="w-1/2" aria-hidden="true" fill="none" strokeWidth="6">
    <path d="M30 14 48 46H12Z" className="stroke-pink" />
    <rect x="70" y="12" width="36" height="36" className="stroke-lime" />
    <circle cx="30" cy="88" r="18" className="stroke-[#4fc3f7]" />
    <path d="m72 72 32 32m0-32-32 32" className="stroke-violet" />
  </svg>
)

export const homeLoader = () => getCatalog()

export const HomePage = () => {
  const { categories, products } = useLoaderData<typeof homeLoader>()
  const promos = products.filter((p) => p.promo)

  return (
    <>
      <title>UseDev | Hora de abraçar seu lado geek</title>

      <section className="retro-grid">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-10 md:grid-cols-2 md:gap-14 md:py-0">
          <ProductImage
            src="/images/hero.webp"
            alt="Pessoa vestindo a camiseta UseDev com símbolos de controle de videogame"
            eager
            className="aspect-[4/3] w-full md:aspect-[5/4] md:self-end"
            fallback={<ControllerGlyphs />}
          />
          <div className="pb-6 md:py-16">
            <h1 className="text-4xl leading-tight font-bold md:text-5xl">
              <span className="text-pink">Hora de abraçar seu </span>
              <span className="text-lime">lado geek!</span>
            </h1>
            <a
              href="#promos"
              className="mt-8 inline-flex rounded-full bg-violet px-6 py-3 text-sm font-semibold text-white shadow-[0_0_0_0_var(--color-pink)] transition-shadow hover:shadow-[4px_4px_0_0_var(--color-pink)]"
            >
              Ver as novidades!
            </a>
          </div>
        </div>
      </section>

      <section aria-labelledby="categorias" className="mx-auto max-w-6xl px-5 py-14">
        <h2 id="categorias" className="text-center text-2xl font-semibold">
          Categorias
        </h2>
        <p className="mx-auto mt-3 mb-8 max-w-2xl text-center text-sm text-navy/80">
          De roupas a gadgets tecnológicos temos tudo para atender suas paixões e hobbies com estilo e
          autenticidade.
        </p>
        <CategoryGrid categories={categories} />
      </section>

      <section id="promos" aria-labelledby="promos-title" className="mx-auto max-w-6xl scroll-mt-24 px-5 pb-16">
        <h2 id="promos-title" className="mb-6 text-2xl font-semibold">
          Promos especiais
        </h2>
        <ProductGrid products={promos} />
      </section>
    </>
  )
}
