import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { readStorage, writeStorage } from '../../lib/storage'
import { FavoritesContext } from './favoritesContext'

const STORAGE_KEY = 'usedev:favorites:v1'

const isIdList = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every((v) => typeof v === 'string')

export const FavoritesProvider = ({ children }: { children: ReactNode }) => {
  const [ids, setIds] = useState<string[]>(() => readStorage(STORAGE_KEY, isIdList) ?? [])

  useEffect(() => writeStorage(STORAGE_KEY, ids), [ids])

  const toggle = useCallback(
    (id: string) =>
      setIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id])),
    [],
  )

  const value = useMemo(
    () => ({ ids, toggle, isFavorite: (id: string) => ids.includes(id) }),
    [ids, toggle],
  )

  return <FavoritesContext value={value}>{children}</FavoritesContext>
}
