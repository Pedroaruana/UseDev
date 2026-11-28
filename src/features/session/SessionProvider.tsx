import { useMemo, useState, type ReactNode } from 'react'
import { isRecord, readStorage, writeStorage } from '../../lib/storage'
import { SessionContext, type Session } from './sessionContext'

const STORAGE_KEY = 'usedev:session:v1'

const isSession = (value: unknown): value is Session =>
  isRecord(value) && typeof value.name === 'string' && typeof value.email === 'string'

// login fake, so salva o nome no localStorage
export const SessionProvider = ({ children }: { children: ReactNode }) => {
  const [session, setSession] = useState(() => readStorage(STORAGE_KEY, isSession))

  const value = useMemo(
    () => ({
      session,
      signIn: (next: Session) => {
        writeStorage(STORAGE_KEY, next)
        setSession(next)
      },
      signOut: () => {
        localStorage.removeItem(STORAGE_KEY)
        setSession(null)
      },
    }),
    [session],
  )

  return <SessionContext value={value}>{children}</SessionContext>
}
