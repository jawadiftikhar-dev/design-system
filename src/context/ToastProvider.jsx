import { useCallback, useEffect, useRef, useState } from 'react'
import Toast from '../components/Toast/Toast'
import { ToastContext } from './toast-context'

export default function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const timersRef = useRef({})
  const toastsRef = useRef([])

  const removeToast = useCallback((id) => {
    if (timersRef.current[id]) {
      clearTimeout(timersRef.current[id])
      delete timersRef.current[id]
    }
    toastsRef.current = toastsRef.current.filter((item) => item.id !== id)
    setToasts((previous) => previous.filter((item) => item.id !== id))
  }, [])

  const addToast = useCallback(
    ({ message, title = '', variant = 'info', duration = 4000 }) => {
      // Deduplicate by message + variant: reset the timer instead of stacking.
      const existing = toastsRef.current.find(
        (item) => item.message === message && item.variant === variant
      )

      if (existing) {
        if (timersRef.current[existing.id]) {
          clearTimeout(timersRef.current[existing.id])
        }
        if (duration > 0) {
          timersRef.current[existing.id] = setTimeout(() => {
            removeToast(existing.id)
          }, duration)
        }
        return existing.id
      }

      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
      const nextToast = { id, message, title, variant }

      toastsRef.current = [...toastsRef.current, nextToast]
      setToasts((previous) => [...previous, nextToast])

      if (duration > 0) {
        timersRef.current[id] = setTimeout(() => {
          removeToast(id)
        }, duration)
      }

      return id
    },
    [removeToast]
  )

  const clearAllToasts = useCallback(() => {
    Object.values(timersRef.current).forEach((timerId) => clearTimeout(timerId))
    timersRef.current = {}
    toastsRef.current = []
    setToasts([])
  }, [])

  // Clear pending timers on unmount to avoid state updates after teardown.
  useEffect(() => {
    const timers = timersRef.current
    return () => {
      Object.values(timers).forEach((timerId) => clearTimeout(timerId))
    }
  }, [])

  return (
    <ToastContext.Provider
      value={{ toasts, addToast, removeToast, clearAllToasts }}
    >
      {children}
      <Toast toasts={toasts} onDismiss={removeToast} />
    </ToastContext.Provider>
  )
}
