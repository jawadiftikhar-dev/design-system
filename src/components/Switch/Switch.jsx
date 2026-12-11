import { useId } from 'react'
import styles from './Switch.module.css'

export default function Switch({
  label,
  description,
  disabled = false,
  id,
  className = '',
  ...rest
}) {
  const generatedId = useId()
  const inputId = id || generatedId
  const descriptionId = `${inputId}-description`

  return (
    <label
      htmlFor={inputId}
      className={`${styles.row} ${disabled ? styles.disabled : ''} ${className}`.trim()}
    >
      <span className={styles.text}>
        <span className={styles.label}>{label}</span>
        {description && (
          <span id={descriptionId} className={styles.description}>
            {description}
          </span>
        )}
      </span>

      <span className={styles.control}>
        <input
          id={inputId}
          type="checkbox"
          role="switch"
          className={styles.input}
          disabled={disabled}
          aria-describedby={description ? descriptionId : undefined}
          {...rest}
        />
        <span className={styles.track} aria-hidden="true">
          <span className={styles.thumb} />
        </span>
      </span>
    </label>
  )
}
