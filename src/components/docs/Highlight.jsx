/**
 * Highlights the first case-insensitive match of the query inside text.
 * Styling comes from the global `mark` treatment.
 */
export default function Highlight({ text, query }) {
  const needle = query.trim()
  if (!needle) return text

  const index = text.toLowerCase().indexOf(needle.toLowerCase())
  if (index === -1) return text

  return (
    <>
      {text.slice(0, index)}
      <mark>{text.slice(index, index + needle.length)}</mark>
      {text.slice(index + needle.length)}
    </>
  )
}
