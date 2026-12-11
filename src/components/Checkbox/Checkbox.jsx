import { useId } from 'react'
import styles from './Checkbox.module.css'

export default function Checkbox({
  label,
  description,
  error = false,
  errorMessage = '',
  disabled = false,
  id,
  className = '',
  ...rest
}) {
  const generatedId = useId()
  const inputId = id || generatedId
  const descriptionId = `${inputId}-description`
  const errorId = `${inputId}-error`

  const hasError = Boolean(error)
  const resolvedError =
    typeof error === 'string' && error.trim().length > 0 ? error : errorMessage

  const describedBy =
    hasError && resolvedError ? errorId : description ? descriptionId : undefined

  return (
    <div className={`${styles.field} ${className}`.trim()}>
      <label
        htmlFor={inputId}
        className={`${styles.row} ${disabled ? styles.disabled : ''}`.trim()}
      >
        <input
          id={inputId}
          type="checkbox"
          className={styles.input}
          disabled={disabled}
          aria-invalid={hasError ? 'true' : undefined}
          aria-describedby={describedBy}
          {...rest}
        />

        <span className={styles.text}>
          <span className={styles.label}>{label}</span>
          {description && (
            <span id={descriptionId} className={styles.description}>
              {description}
            </span>
          )}
        </span>
      </label>

      {hasError && resolvedError && (
        <span id={errorId} className={styles.errorText} role="alert">
          {resolvedError}
        </span>
      )}
    </div>
  )
}
