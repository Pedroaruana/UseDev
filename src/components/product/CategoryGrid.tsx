import { Link } from 'react-router-dom'
import type { Category } from '../../types/catalog'
import { ProductImage } from '../ui/ProductImage'

// mesmo mosaico do figma
const spans = ['md:col-span-2', 'md:col-span-1', 'md:col-span-1', 'md:col-span-2']

export const CategoryGrid = ({ categories }: { categories: Category[] }) => (
  <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-5">
    {categories.map((c, i) => (
      <li key={c.slug} className={spans[i % spans.length]}>
        <Link
          to={`/categoria/${c.slug}`}
          className="group flex h-full flex-col overflow-hidden bg-white shadow-[0_4px_16px_-8px_rgb(12_5_51/0.35)]"
        >
          <div className="overflow-hidden bg-night">
            <ProductImage
              src={c.image}
              alt=""
              className="aspect-[4/3] w-full transition-transform duration-500 group-hover:scale-105 md:aspect-auto md:h-56"
            />
          </div>
          <span className="py-3 text-center font-display text-sm font-semibold tracking-wide transition-colors group-hover:text-violet md:text-base">
            {c.name}
          </span>
        </Link>
      </li>
    ))}
  </ul>
)
