import Badge from '../../components/Badge/Badge'
import DocPage from '../../components/docs/DocPage'
import { tokens } from '../../lib/tokens'
import styles from './Foundations.module.css'

export default function Typography() {
  return (
    <DocPage
      eyebrow="Foundations / Typography"
      title="Typography"
      description="Three families with distinct jobs: an editorial serif for display, a tight grotesque for the interface, and a mono for annotations and code."
      meta={
        <>
          <Badge variant="brand">3 families</Badge>
          <Badge>10 size steps</Badge>
          <Badge variant="success" dot>
            Fluid display scale
          </Badge>
        </>
      }
      toc={[
        { id: 'families', label: 'Families' },
        { id: 'scale', label: 'Type scale' },
        { id: 'weights', label: 'Weights' },
        { id: 'guidance', label: 'Guidance' },
      ]}
    >
      <section id="families" className="section">
        <div className="sectionHead">
          <span className="kicker">01 · Families</span>
          <h2 className="sectionTitle">Three voices</h2>
          <p className="sectionDesc">
            Display carries the point of view. Sans carries the work. Mono
            carries the evidence.
          </p>
        </div>

        <div className={styles.familyGrid}>
          {Object.entries(tokens.fonts.families).map(([key, token]) => (
            <div
              key={key}
              className={styles.familyCard}
              style={{ fontFamily: `var(${token.cssVar})` }}
            >
              <div className={styles.familyHead}>
                <span className={styles.familyLabel}>{token.label}</span>
                <code className={styles.familyVar}>{token.cssVar}</code>
              </div>
              <div className={styles.familySpecimen}>Aa Bb Cc 0123</div>
              <p className={styles.familyCharset}>
                ABCDEFGHIJKLMNOPQRSTUVWXYZ
                <br />
                abcdefghijklmnopqrstuvwxyz
                <br />
                0123456789 !@#$%
              </p>
              <p className={styles.familyDesc}>{token.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="scale" className="section">
        <div className="sectionHead">
          <span className="kicker">02 · Scale</span>
          <h2 className="sectionTitle">A modular scale</h2>
          <p className="sectionDesc">
            UI sizes are fixed rem steps; the two largest steps are fluid
            clamps so display type never overflows a narrow viewport.
          </p>
        </div>

        <div className={styles.typeList}>
          {Object.entries(tokens.fonts.sizes).map(([key, token]) => (
            <div key={key} className={styles.typeRow}>
              <div className={styles.typeMeta}>
                <span className={styles.typeName}>text-{key}</span>
                <code className={styles.typeVar}>{token.cssVar}</code>
                <span className={styles.typeSpecs}>
                  {token.value} · {token.px}
                </span>
              </div>
              <div
                className={styles.typeSample}
                style={{ fontSize: `var(${token.cssVar})` }}
              >
                {token.sample}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="weights" className="section">
        <div className="sectionHead">
          <span className="kicker">03 · Weights</span>
          <h2 className="sectionTitle">Four weights, no more</h2>
        </div>

        <div className={styles.weightGrid}>
          {Object.entries(tokens.fonts.weights).map(([key, token]) => (
            <div key={key} className={styles.weightCard}>
              <span
                className={styles.weightSample}
                style={{ fontWeight: `var(${token.cssVar})` }}
              >
                Design System
              </span>
              <span className={styles.weightMeta}>
                <span>{key}</span>
                <code>
                  {token.value} · {token.cssVar}
                </code>
              </span>
            </div>
          ))}
        </div>
      </section>

      <section id="guidance" className="section">
        <div className="sectionHead">
          <span className="kicker">04 · Guidance</span>
          <h2 className="sectionTitle">Setting text</h2>
        </div>

        <div className="prose">
          <ul>
            <li>
              Body copy is at least <strong>16px</strong>. Nothing important is
              set smaller than 12px.
            </li>
            <li>
              Keep long-form measure between <strong>60 and 75 characters</strong>.
              Prose on this site is capped at 68ch.
            </li>
            <li>
              Use <strong>1.45–1.7</strong> line-height for body copy and tighter
              leading for display.
            </li>
            <li>
              Numbers in tables and metrics use the mono family for tabular
              alignment.
            </li>
            <li>
              Use real quotes, apostrophes, and dashes. Headings balance, and
              paragraphs avoid orphans with <code>text-wrap: pretty</code>.
            </li>
          </ul>
        </div>

        <div className={styles.measureDemo}>
          <span className={styles.measureLabel}>68ch measure</span>
          A design system is only as good as the decisions it makes repeatable.
          When a measure is too wide the eye loses its place on the return
          sweep; when it is too narrow the rhythm stutters. This paragraph is
          capped at 68 characters so the shape of a comfortable reading line is
          visible rather than theoretical.
        </div>
      </section>
    </DocPage>
  )
}
