import CodeBlock from './CodeBlock'
import styles from './Example.module.css'

export default function Example({
  title,
  description,
  children,
  code,
  language = 'jsx',
  filename,
  layout = 'center',
}) {
  return (
    <figure className={styles.plate}>
      {(title || description) && (
        <figcaption className={styles.caption}>
          {title && <span className={styles.title}>{title}</span>}
          {description && (
            <span className={styles.description}>{description}</span>
          )}
        </figcaption>
      )}

      <div className={styles.preview} data-layout={layout}>
        {children}
      </div>

      {code && (
        <CodeBlock
          code={code}
          language={language}
          filename={filename}
          className={styles.code}
        />
      )}
    </figure>
  )
}
