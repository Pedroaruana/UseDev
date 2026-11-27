import type { Catalog, Product } from '../types/catalog'

const CATALOG_URL = '/api/catalog.json'

let cache: Promise<Catalog> | null = null

export const getCatalog = (): Promise<Catalog> => {
  cache ??= fetch(CATALOG_URL)
    .then((res) => {
      if (!res.ok) throw new Response('Falha ao carregar o catálogo', { status: res.status })
      return res.json() as Promise<Catalog>
    })
    .catch((err: unknown) => {
      cache = null
      throw err
    })
  return cache
}

export const getProductBySlug = async (slug: string) => {
  const { products, categories } = await getCatalog()
  const product = products.find((p) => p.slug === slug)
  if (!product) throw new Response('Produto não encontrado', { status: 404 })
  const category = categories.find((c) => c.slug === product.category)
  const related = products.filter((p) => p.category === product.category && p.id !== product.id)
  return { product, category, related }
}

export const getCategoryBySlug = async (slug: string) => {
  const { products, categories } = await getCatalog()
  const category = categories.find((c) => c.slug === slug)
  if (!category) throw new Response('Categoria não encontrada', { status: 404 })
  return { category, categories, products: products.filter((p) => p.category === slug) }
}

const normalize = (text: string) =>
  text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim()

export const searchProducts = (products: Product[], query: string) => {
  const terms = normalize(query).split(/\s+/).filter(Boolean)
  if (terms.length === 0) return []
  return products.filter((p) => {
    const haystack = normalize(`${p.name} ${p.description} ${p.category}`)
    return terms.every((t) => haystack.includes(t))
  })
}
