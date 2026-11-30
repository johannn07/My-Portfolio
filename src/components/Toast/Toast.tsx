import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { FiCheckCircle, FiX } from 'react-icons/fi'
import styles from './Toast.module.css'

type ToastApi = { show(message: string): void }

const ToastContext = createContext<ToastApi | null>(null)

/** The success "alert": a polite live-region toast that hides itself after 4 s. */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState<string | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  const show = useCallback((msg: string) => {
    clearTimeout(timer.current)
    setMessage(msg)
    timer.current = setTimeout(() => setMessage(null), 4000)
  }, [])

  useEffect(() => () => clearTimeout(timer.current), [])

  return (
    <ToastContext.Provider value={{ show }}>
      {children}
      <div role="status" aria-live="polite" className={styles.region}>
        {message && (
          <div className={styles.toast} key={message + Date.now()}>
            <FiCheckCircle aria-hidden="true" className={styles.icon} />
            <span>{message}</span>
            <button type="button" className={styles.close} onClick={() => setMessage(null)} aria-label="Dismiss">
              <FiX aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast(): ToastApi {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used inside <ToastProvider>')
  return ctx
}
