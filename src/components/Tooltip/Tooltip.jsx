import { cloneElement, isValidElement, useEffect, useId, useState } from 'react'
import styles from './Tooltip.module.css'

export default function Tooltip({ label, children, placement = 'top' }) {
  const [open, setOpen] = useState(false)
  const id = useId()

  // Escape dismisses an open tooltip (WCAG 1.4.13).
  useEffect(() => {
    if (!open) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open])

  if (!isValidElement(children)) return children

  const child = cloneElement(children, {
    'aria-describedby': open
      ? id
      : children.props['aria-describedby'],
  })

  return (
    <span
      className={styles.wrapper}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      {child}
      {open && (
        <span
          role="tooltip"
          id={id}
          className={`${styles.tooltip} ${styles[placement]}`}
        >
          {label}
        </span>
      )}
    </span>
  )
}
