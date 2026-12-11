export default function BrandMark({ size = 28, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      className={className}
      role="img"
      aria-label="Design System mark"
    >
      <rect width="32" height="32" rx="8" fill="var(--text-primary)" />
      <rect
        x="8"
        y="8"
        width="16"
        height="3.5"
        rx="1.75"
        fill="var(--bg-canvas)"
      />
      <rect
        x="8"
        y="14.25"
        width="11"
        height="3.5"
        rx="1.75"
        fill="var(--accent-text)"
      />
      <rect
        x="8"
        y="20.5"
        width="6"
        height="3.5"
        rx="1.75"
        fill="var(--color-brand-primary)"
      />
    </svg>
  )
}
