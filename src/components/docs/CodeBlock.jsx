import { useMemo } from 'react'
import useToast from '../../context/useToast'
import useCopyToClipboard from '../../hooks/useCopyToClipboard'
import styles from './CodeBlock.module.css'

const KEYWORDS = {
  jsx: new Set([
    'import', 'from', 'export', 'default', 'function', 'return', 'const',
    'let', 'var', 'if', 'else', 'for', 'while', 'await', 'async', 'new',
    'true', 'false', 'null', 'undefined',
  ]),
  bash: new Set(['npm', 'npx', 'cd', 'git', 'node', 'run']),
  json: new Set(['true', 'false', 'null']),
}

const WORD_CHAR = /[A-Za-z0-9_$]/

/**
 * A tiny, dependency-free tokenizer for display purposes.
 * It only distinguishes comments, strings, keywords, and numbers.
 */
function tokenize(code, language) {
  const keywords = KEYWORDS[language] ?? KEYWORDS.jsx
  const tokens = []
  let plain = ''
  let index = 0

  const push = (type, value) => {
    if (!value) return
    if (plain) {
      tokens.push({ type: 'plain', value: plain })
      plain = ''
    }
    tokens.push({ type, value })
  }

  while (index < code.length) {
    const char = code[index]
    const next = code[index + 1]

    if (char === '/' && next === '/' && language !== 'css') {
      const end = code.indexOf('\n', index)
      const stop = end === -1 ? code.length : end
      push('comment', code.slice(index, stop))
      index = stop
      continue
    }

    if (char === '/' && next === '*') {
      const end = code.indexOf('*/', index + 2)
      const stop = end === -1 ? code.length : end + 2
      push('comment', code.slice(index, stop))
      index = stop
      continue
    }

    if (char === '#' && language === 'bash') {
      const end = code.indexOf('\n', index)
      const stop = end === -1 ? code.length : end
      push('comment', code.slice(index, stop))
      index = stop
      continue
    }

    if (char === "'" || char === '"' || char === '`') {
      let cursor = index + 1
      while (cursor < code.length) {
        if (code[cursor] === '\\') {
          cursor += 2
          continue
        }
        if (code[cursor] === char) {
          cursor += 1
          break
        }
        cursor += 1
      }
      push('string', code.slice(index, cursor))
      index = cursor
      continue
    }

    if (/[0-9]/.test(char) && (index === 0 || !WORD_CHAR.test(code[index - 1]))) {
      let cursor = index
      while (cursor < code.length && /[0-9.]/.test(code[cursor])) cursor += 1
      push('number', code.slice(index, cursor))
      index = cursor
      continue
    }

    if (WORD_CHAR.test(char)) {
      let cursor = index
      while (cursor < code.length && WORD_CHAR.test(code[cursor])) cursor += 1
      const word = code.slice(index, cursor)
      if (keywords.has(word)) push('keyword', word)
      else plain += word
      index = cursor
      continue
    }

    plain += char
    index += 1
  }

  if (plain) tokens.push({ type: 'plain', value: plain })
  return tokens
}

export default function CodeBlock({
  code,
  language = 'jsx',
  filename,
  className = '',
}) {
  const copy = useCopyToClipboard()
  const { addToast } = useToast()
  const source = code.trim()
  const tokens = useMemo(() => tokenize(source, language), [source, language])

  const handleCopy = async () => {
    const copied = await copy(source)
    addToast({
      title: copied ? 'Copied' : 'Copy failed',
      message: copied
        ? `${filename ?? language} copied to clipboard.`
        : 'Select the code manually and copy it.',
      variant: copied ? 'success' : 'error',
      duration: 2200,
    })
  }

  return (
    <div className={`${styles.block} ${className}`.trim()}>
      <div className={styles.bar}>
        <span className={styles.meta}>{filename ?? language}</span>
        <button
          type="button"
          className={styles.copy}
          onClick={handleCopy}
          aria-label="Copy code"
        >
          <svg
            width="13"
            height="13"
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden="true"
          >
            <rect
              x="7"
              y="7"
              width="9"
              height="9"
              rx="1.5"
              stroke="currentColor"
              strokeWidth="1.6"
            />
            <path
              d="M13 7V5.5A1.5 1.5 0 0 0 11.5 4h-7A1.5 1.5 0 0 0 3 5.5v7A1.5 1.5 0 0 0 4.5 14H7"
              stroke="currentColor"
              strokeWidth="1.6"
            />
          </svg>
          <span>Copy</span>
        </button>
      </div>

      <pre className={styles.pre} tabIndex={0} aria-label={`${filename ?? language} code`}>
        <code>
          {tokens.map((token, index) =>
            token.type === 'plain' ? (
              token.value
            ) : (
              <span key={index} className={styles[token.type]}>
                {token.value}
              </span>
            )
          )}
        </code>
      </pre>
    </div>
  )
}
