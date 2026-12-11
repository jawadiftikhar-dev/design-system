/**
 * WCAG 2.x contrast helpers used by the color documentation.
 */

export function hexToRgb(hex) {
  if (typeof hex !== 'string') return null
  const normalized = hex.trim().replace('#', '')
  if (!/^[0-9a-fA-F]{3}$|^[0-9a-fA-F]{6}$/.test(normalized)) return null

  const full =
    normalized.length === 3
      ? normalized
          .split('')
          .map((char) => char + char)
          .join('')
      : normalized

  return {
    r: parseInt(full.slice(0, 2), 16),
    g: parseInt(full.slice(2, 4), 16),
    b: parseInt(full.slice(4, 6), 16),
  }
}

function channelToLinear(channel) {
  const value = channel / 255
  return value <= 0.04045
    ? value / 12.92
    : Math.pow((value + 0.055) / 1.055, 2.4)
}

export function relativeLuminance(hex) {
  const rgb = hexToRgb(hex)
  if (!rgb) return null
  const { r, g, b } = rgb
  return (
    0.2126 * channelToLinear(r) +
    0.7152 * channelToLinear(g) +
    0.0722 * channelToLinear(b)
  )
}

export function contrastRatio(foreground, background) {
  const foregroundLuminance = relativeLuminance(foreground)
  const backgroundLuminance = relativeLuminance(background)
  if (foregroundLuminance === null || backgroundLuminance === null) return null

  const lighter = Math.max(foregroundLuminance, backgroundLuminance)
  const darker = Math.min(foregroundLuminance, backgroundLuminance)
  return (lighter + 0.05) / (darker + 0.05)
}

/**
 * Returns the WCAG level for the given ratio and text size.
 * Large text is >= 24px, or >= 18.66px when bold.
 */
export function wcagLevel(ratio, { large = false } = {}) {
  if (ratio === null) return 'n/a'
  if (ratio >= 7) return 'AAA'
  if (ratio >= 4.5) return 'AA'
  if (large && ratio >= 3) return 'AA Large'
  if (ratio >= 3) return 'AA Large'
  return 'Fail'
}

export function formatRatio(ratio) {
  return ratio === null ? '—' : `${ratio.toFixed(2)}:1`
}

export function bestTextColor(background) {
  const onWhite = contrastRatio('#ffffff', background)
  const onBlack = contrastRatio('#000000', background)
  if (onWhite === null || onBlack === null) return '#000000'
  return onWhite >= onBlack ? '#ffffff' : '#000000'
}
