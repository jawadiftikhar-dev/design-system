import { describe, expect, it } from 'vitest'
import {
  bestTextColor,
  contrastRatio,
  formatRatio,
  hexToRgb,
  relativeLuminance,
  wcagLevel,
} from './contrast'

describe('contrast utilities', () => {
  it('parses 3- and 6-digit hex values and rejects invalid input', () => {
    expect(hexToRgb('#fff')).toEqual({ r: 255, g: 255, b: 255 })
    expect(hexToRgb('#4F46E5')).toEqual({ r: 79, g: 70, b: 229 })
    expect(hexToRgb('nope')).toBeNull()
    expect(hexToRgb(undefined)).toBeNull()
  })

  it('computes relative luminance bounds', () => {
    expect(relativeLuminance('#000000')).toBe(0)
    expect(relativeLuminance('#ffffff')).toBeCloseTo(1, 5)
  })

  it('returns 21:1 for black on white and 1:1 for identical colors', () => {
    expect(contrastRatio('#000000', '#ffffff')).toBeCloseTo(21, 5)
    expect(contrastRatio('#4F46E5', '#4F46E5')).toBeCloseTo(1, 5)
    expect(contrastRatio('nope', '#ffffff')).toBeNull()
  })

  it('flags mid-gray on white as AA Large only', () => {
    const ratio = contrastRatio('#777777', '#ffffff')
    expect(ratio).toBeGreaterThan(4.4)
    expect(ratio).toBeLessThan(4.5)
    expect(wcagLevel(ratio)).toBe('AA Large')
  })

  it('classifies WCAG levels', () => {
    expect(wcagLevel(21)).toBe('AAA')
    expect(wcagLevel(5)).toBe('AA')
    expect(wcagLevel(3.2)).toBe('AA Large')
    expect(wcagLevel(2.1)).toBe('Fail')
    expect(wcagLevel(null)).toBe('n/a')
  })

  it('picks the readable text color for a background', () => {
    expect(bestTextColor('#F7F5F0')).toBe('#000000')
    expect(bestTextColor('#191813')).toBe('#ffffff')
  })

  it('formats ratios for display', () => {
    expect(formatRatio(4.5)).toBe('4.50:1')
    expect(formatRatio(null)).toBe('—')
  })
})
