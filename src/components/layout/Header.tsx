import { useState, type FormEvent } from 'react'
import { Link, NavLink, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { useCart } from '../../features/cart/cartContext'
import { useFavorites } from '../../features/favorites/favoritesContext'
import { useSession } from '../../features/session/sessionContext'
import { plural } from '../../lib/format'
import { Logo } from '../ui/Logo'
import { CartIcon, HeartIcon, SearchIcon, UserIcon } from '../ui/icons'

const Badge = ({ value }: { value: number }) =>
  value > 0 ? (
    <span
      key={value}
      className="bump absolute -top-1.5 -right-2 grid h-4 min-w-4 place-items-center rounded-full bg-pink px-1 text-[10px] font-semibold text-white"
    >
      {value > 99 ? '99+' : value}
    </span>
  ) : null

const SearchForm = ({ initial, className = '' }: { initial: string; className?: string }) => {
  const navigate = useNavigate()
  const [query, setQuery] = useState(initial)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const q = query.trim()
    if (q) navigate(`/busca?q=${encodeURIComponent(q)}`)
  }

  return (
    <form role="search" onSubmit={submit} className={`relative ${className}`}>
      <label htmlFor="site-search" className="sr-only">
        Buscar produtos
      </label>
      <input
        id="site-search"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="O que você procura?"
        className="w-full rounded-full bg-mist py-2.5 pr-11 pl-5 text-sm placeholder:text-navy/60 focus:bg-white focus:ring-2 focus:ring-violet focus:outline-none"
      />
      <button
        type="submit"
        aria-label="Buscar"
        className="absolute top-1/2 right-3 -translate-y-1/2 p-1 text-navy hover:text-violet"
      >
        <SearchIcon size={16} />
      </button>
    </form>
  )
}

export const Header = () => {
  const { count } = useCart()
  const { ids } = useFavorites()
  const { session } = useSession()
  const firstName = session?.name.split(' ')[0]
  const [params] = useSearchParams()
  const { pathname } = useLocation()
  // key pra resetar o input quando a busca muda pela url
  const currentQuery = pathname === '/busca' ? (params.get('q') ?? '') : ''

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-8 gap-y-3 px-5 py-3 md:flex-nowrap md:py-4">
        <Link to="/" aria-label="UseDev, página inicial" className="text-night">
          <Logo />
        </Link>

        <NavLink
          to="/sobre"
          className={({ isActive }) =>
            `hidden text-sm md:block ${isActive ? 'text-violet' : 'hover:text-violet'}`
          }
        >
          Sobre nós
        </NavLink>

        <SearchForm
          key={currentQuery}
          initial={currentQuery}
          className="order-last w-full md:order-none md:max-w-md md:flex-1"
        />

        <nav aria-label="Conta e carrinho" className="ml-auto flex items-center gap-5">
          <Link to="/login" className="flex items-center gap-3 text-sm hover:text-violet">
            <span className="hidden sm:inline">{firstName ? `Olá, ${firstName}` : 'Login'}</span>
            <UserIcon size={22} />
            <span className="sr-only sm:hidden">{firstName ? 'Minha conta' : 'Login'}</span>
          </Link>
          <Link to="/favoritos" className="relative hover:text-violet" aria-label={`Favoritos, ${plural(ids.length, 'item', 'itens')}`}>
            <HeartIcon size={21} />
            <Badge value={ids.length} />
          </Link>
          <Link to="/carrinho" className="relative hover:text-violet" aria-label={`Carrinho, ${plural(count, 'item', 'itens')}`}>
            <CartIcon size={22} />
            <Badge value={count} />
          </Link>
        </nav>
      </div>
    </header>
  )
}
