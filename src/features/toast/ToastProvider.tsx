import { useCallback, useEffect, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ToastContext, type Toast } from './toastContext'

const DURATION_MS = 3500

export const ToastProvider = ({ children }: { children: ReactNode }) => {
  const [toast, setToast] = useState<(Toast & { id: number }) | null>(null)

  const show = useCallback((next: Toast) => setToast({ ...next, id: Date.now() }), [])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), DURATION_MS)
    return () => clearTimeout(timer)
  }, [toast])

  return (
    <ToastContext value={show}>
      {children}
      <div
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4"
      >
        {toast && (
          <div
            key={toast.id}
            className="toast-in pointer-events-auto flex items-center gap-4 border-l-4 border-lime bg-night px-5 py-3 text-sm text-white shadow-[6px_6px_0_var(--color-violet)]"
          >
            <span>{toast.message}</span>
            {toast.action && (
              <Link
                to={toast.action.to}
                onClick={() => setToast(null)}
                className="font-display text-xs font-semibold tracking-wide text-lime underline-offset-4 hover:underline"
              >
                {toast.action.label}
              </Link>
            )}
          </div>
        )}
      </div>
    </ToastContext>
  )
}
