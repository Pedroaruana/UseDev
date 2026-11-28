import { createContext, useContext } from 'react'

export type FavoritesValue = {
  ids: string[]
  isFavorite: (id: string) => boolean
  toggle: (id: string) => void
}

export const FavoritesContext = createContext<FavoritesValue | null>(null)

export const useFavorites = () => {
  const ctx = useContext(FavoritesContext)
  if (!ctx) throw new Error('useFavorites precisa estar dentro de <FavoritesProvider>')
  return ctx
}
