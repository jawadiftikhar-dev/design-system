export default function BrandMark({ size = 28, className = '' }) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}brand/logo-500.png`}
      width={size}
      height={size}
      className={className}
      alt=""
      aria-hidden="true"
      decoding="async"
      style={{ borderRadius: Math.round(size * 0.22) }}
    />
  )
}
