import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import tokens from '../../tokens.json'

const css = readFileSync(
  resolve(process.cwd(), 'src/styles/tokens.css'),
  'utf8'
)

function collectTokens(node, path = '') {
  if (Array.isArray(node)) {
    return node.flatMap((item, index) =>
      collectTokens(item, `${path}[${index}]`)
    )
  }
  if (node && typeof node === 'object') {
    if (typeof node.cssVar === 'string') {
      return [{ path, cssVar: node.cssVar, value: node.value }]
    }
    return Object.entries(node).flatMap(([key, value]) =>
      collectTokens(value, path ? `${path}.${key}` : key)
    )
  }
  return []
}

function parseDeclarations(source) {
  const map = new Map()
  const regex = /(--[\w-]+)\s*:\s*([^;]+);/g
  let match
  while ((match = regex.exec(source)) !== null) {
    const [, name, value] = match
    // Keep the first declaration: :root holds the light values.
    if (!map.has(name)) map.set(name, value.trim())
  }
  return map
}

const entries = collectTokens(tokens)
const declarations = parseDeclarations(css)

describe('token sync', () => {
  it('discovers a substantial token set', () => {
    expect(entries.length).toBeGreaterThan(50)
  })

  it.each(entries)(
    '$cssVar from tokens.json is declared in tokens.css',
    ({ cssVar }) => {
      expect(declarations.has(cssVar)).toBe(true)
    }
  )

  it('keeps hex values identical between tokens.json and tokens.css', () => {
    const hexEntries = entries.filter((entry) =>
      /^#[0-9a-fA-F]{3,8}$/.test(entry.value ?? '')
    )
    expect(hexEntries.length).toBeGreaterThan(10)

    for (const entry of hexEntries) {
      expect(declarations.get(entry.cssVar)?.toLowerCase()).toBe(
        entry.value.toLowerCase()
      )
    }
  })
})
