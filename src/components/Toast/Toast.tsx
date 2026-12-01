import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { FiCheckCircle, FiX } from 'react-icons/fi'
import styles from './Toast.module.css'

type ToastApi = { show(message: string): void }

const ToastContext = createContext<ToastApi | null>(null)

const VISIBLE_MS = 4000

/**
 * The success "alert": a polite live-region toast that hides itself after 4 s.
 * The countdown pauses while it's hovered or focused (so it can be read or dismissed),
 * and restarts when you leave it.
 */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<{ id: number; message: string } | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const nextId = useRef(0)

  const startTimer = useCallback(() => {
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setToast(null), VISIBLE_MS)
  }, [])
  const stopTimer = useCallback(() => clearTimeout(timer.current), [])

  const show = useCallback(
    (message: string) => {
      setToast({ id: ++nextId.current, message })
      startTimer()
    },
    [startTimer],
  )

  useEffect(() => () => clearTimeout(timer.current), [])

  const api = useMemo(() => ({ show }), [show])

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div role="status" aria-live="polite" className={styles.region}>
        {toast && (
          <div
            className={styles.toast}
            key={toast.id}
            onMouseEnter={stopTimer}
            onMouseLeave={startTimer}
            onFocus={stopTimer}
            onBlur={startTimer}
          >
            <FiCheckCircle aria-hidden="true" className={styles.icon} />
            <span>{toast.message}</span>
            <button type="button" className={styles.close} onClick={() => setToast(null)} aria-label="Dismiss">
              <FiX aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </ToastContext.Provider>
  )
}

// oxlint-disable-next-line react/only-export-components -- the hook belongs with its provider
export function useToast(): ToastApi {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used inside <ToastProvider>')
  return ctx
}
