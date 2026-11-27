export type Category = {
  slug: string
  name: string
  image: string
}

export type Product = {
  id: string
  slug: string
  name: string
  description: string
  details: string
  price: number
  category: string
  image: string
  colors?: string[]
  sizes?: string[]
  stock: number
  promo?: boolean
}

export type Catalog = {
  categories: Category[]
  products: Product[]
}
