import { useId } from 'react'
import styles from './Textarea.module.css'

export default function Textarea({
  label,
  variant = 'outline',
  error = false,
  errorMessage = '',
  helperText = '',
  disabled = false,
  rows = 4,
  id,
  className = '',
  ...rest
}) {
  const generatedId = useId()
  const textareaId = id || generatedId
  const errorId = `${textareaId}-error`
  const helperId = `${textareaId}-helper`

  const hasError = Boolean(error)
  const resolvedError =
    typeof error === 'string' && error.trim().length > 0 ? error : errorMessage

  const describedBy =
    hasError && resolvedError ? errorId : helperText ? helperId : undefined

  const textareaClasses = [
    styles.textarea,
    styles[variant],
    hasError ? styles.error : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={styles.field}>
      {label && (
        <label htmlFor={textareaId} className={styles.label}>
          {label}
        </label>
      )}

      <textarea
        id={textareaId}
        rows={rows}
        className={textareaClasses}
        disabled={disabled}
        aria-invalid={hasError ? 'true' : undefined}
        aria-describedby={describedBy}
        {...rest}
      />

      {hasError && resolvedError ? (
        <span id={errorId} className={styles.errorText} role="alert">
          {resolvedError}
        </span>
      ) : (
        helperText && (
          <span id={helperId} className={styles.helper}>
            {helperText}
          </span>
        )
      )}
    </div>
  )
}
