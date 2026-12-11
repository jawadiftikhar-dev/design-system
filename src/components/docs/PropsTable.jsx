import styles from './PropsTable.module.css'

export default function PropsTable({ rows, caption }) {
  if (!rows?.length) return null

  return (
    <div className={styles.wrap}>
      <table className={styles.table}>
        {caption && <caption className={styles.caption}>{caption}</caption>}
        <thead>
          <tr>
            <th scope="col">Prop</th>
            <th scope="col">Type</th>
            <th scope="col">Default</th>
            <th scope="col">Description</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.name}>
              <td>
                <code className={styles.name}>{row.name}</code>
                {row.required && (
                  <span className={styles.required} aria-label="required">
                    *
                  </span>
                )}
              </td>
              <td>
                <code className={styles.type}>{row.type}</code>
              </td>
              <td>
                {row.default ? (
                  <code className={styles.default}>{row.default}</code>
                ) : (
                  <span className={styles.empty}>—</span>
                )}
              </td>
              <td className={styles.desc}>{row.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
