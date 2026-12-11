import styles from './Kbd.module.css'

export default function Kbd({ children, className = '', ...rest }) {
  return (
    <kbd className={`${styles.kbd} ${className}`.trim()} {...rest}>
      {children}
    </kbd>
  )
}
