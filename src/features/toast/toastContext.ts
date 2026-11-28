import { createContext, useContext } from 'react'

export type Toast = {
  message: string
  action?: { label: string; to: string }
}

export const ToastContext = createContext<((toast: Toast) => void) | null>(null)

export const useToast = () => {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast precisa estar dentro de <ToastProvider>')
  return ctx
}
