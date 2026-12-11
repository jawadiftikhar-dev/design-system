import { useId, useRef, useState } from 'react'
import styles from './Tabs.module.css'

export default function Tabs({
  items = [],
  defaultValue,
  value,
  onChange,
  label = 'Tabs',
  className = '',
}) {
  const generatedId = useId()
  const [internalValue, setInternalValue] = useState(
    defaultValue ?? items[0]?.value
  )
  const activeValue = value !== undefined ? value : internalValue
  const tabRefs = useRef({})

  const select = (nextValue) => {
    if (value === undefined) setInternalValue(nextValue)
    onChange?.(nextValue)
  }

  const handleKeyDown = (event) => {
    const enabled = items.filter((item) => !item.disabled)
    if (enabled.length === 0) return

    const currentIndex = enabled.findIndex(
      (item) => item.value === activeValue
    )
    let nextIndex = null

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (currentIndex + 1) % enabled.length
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (currentIndex - 1 + enabled.length) % enabled.length
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = enabled.length - 1
    }

    if (nextIndex !== null) {
      event.preventDefault()
      const next = enabled[nextIndex]
      select(next.value)
      tabRefs.current[next.value]?.focus()
    }
  }

  return (
    <div className={`${styles.tabs} ${className}`.trim()}>
      <div role="tablist" aria-label={label} className={styles.list}>
        {items.map((item) => {
          const selected = item.value === activeValue
          return (
            <button
              key={item.value}
              ref={(element) => {
                tabRefs.current[item.value] = element
              }}
              id={`${generatedId}-tab-${item.value}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`${generatedId}-panel-${item.value}`}
              tabIndex={selected ? 0 : -1}
              disabled={item.disabled}
              className={`${styles.tab} ${selected ? styles.tabActive : ''}`.trim()}
              onClick={() => select(item.value)}
              onKeyDown={handleKeyDown}
            >
              {item.label}
            </button>
          )
        })}
      </div>

      {items.map((item) => (
        <div
          key={item.value}
          id={`${generatedId}-panel-${item.value}`}
          role="tabpanel"
          aria-labelledby={`${generatedId}-tab-${item.value}`}
          hidden={item.value !== activeValue}
          tabIndex={0}
          className={styles.panel}
        >
          {item.content}
        </div>
      ))}
    </div>
  )
}
