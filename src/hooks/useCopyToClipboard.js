import { useCallback } from 'react'

/**
 * Copy text to the clipboard with a graceful fallback for insecure contexts.
 * Resolves to true when the copy succeeded.
 */
export default function useCopyToClipboard() {
  return useCallback(async (text) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text)
        return true
      }
    } catch {
      // Fall through to the legacy path below.
    }

    try {
      const textarea = document.createElement('textarea')
      textarea.value = text
      textarea.setAttribute('readonly', '')
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      const copied = document.execCommand('copy')
      document.body.removeChild(textarea)
      return copied
    } catch {
      return false
    }
  }, [])
}
