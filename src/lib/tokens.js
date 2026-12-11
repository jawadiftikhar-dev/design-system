import tokens from '../../tokens.json'

export { tokens }

/**
 * Counts token entries (objects carrying a cssVar) in the tokens tree.
 */
export function countTokens(node) {
  if (Array.isArray(node)) {
    return node.reduce((sum, item) => sum + countTokens(item), 0)
  }
  if (node && typeof node === 'object') {
    if (typeof node.cssVar === 'string') return 1
    return Object.values(node).reduce(
      (sum, value) => sum + countTokens(value),
      0
    )
  }
  return 0
}
