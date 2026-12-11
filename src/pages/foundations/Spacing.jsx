import Badge from '../../components/Badge/Badge'
import DocPage from '../../components/docs/DocPage'
import { tokens } from '../../lib/tokens'
import styles from './Foundations.module.css'

const contexts = [
  { label: 'Icon gap', value: 'var(--space-1)', note: '4px' },
  { label: 'Control padding', value: 'var(--space-3)', note: '12px' },
  { label: 'Card padding', value: 'var(--space-6)', note: '24px' },
  { label: 'Section rhythm', value: 'var(--space-12)', note: '48px' },
]

export default function Spacing() {
  return (
    <DocPage
      eyebrow="Foundations / Spacing"
      title="Spacing"
      description="A single 4px rhythm, named once and used everywhere. Space is structure: it communicates grouping before any border does."
      meta={
        <>
          <Badge variant="brand">12 steps</Badge>
          <Badge>4px base</Badge>
          <Badge variant="success" dot>
            Used by layout and components
          </Badge>
        </>
      }
      toc={[
        { id: 'scale', label: 'Scale' },
        { id: 'contexts', label: 'In context' },
        { id: 'guidance', label: 'Guidance' },
      ]}
    >
      <section id="scale" className="section">
        <div className="sectionHead">
          <span className="kicker">01 · Scale</span>
          <h2 className="sectionTitle">Twelve steps</h2>
          <p className="sectionDesc">
            Each bar is drawn at its true size, so the jump from a 4px gap to a
            96px page rhythm is visible rather than abstract.
          </p>
        </div>

        <div className={styles.spacingList}>
          {Object.entries(tokens.spacing).map(([key, token]) => (
            <div key={key} className={styles.spacingRow}>
              <div className={styles.spacingMeta}>
                <span className={styles.spacingName}>space-{key}</span>
                <span className={styles.spacingValue}>
                  {token.px} · {token.value}
                </span>
              </div>

              <div className={styles.spacingTrack} aria-hidden="true">
                <span
                  className={styles.spacingBar}
                  style={{ width: `var(${token.cssVar})` }}
                />
              </div>

              <span className={styles.spacingUsage}>{token.usage}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="contexts" className="section">
        <div className="sectionHead">
          <span className="kicker">02 · Context</span>
          <h2 className="sectionTitle">Same scale, different jobs</h2>
        </div>

        <div className={styles.rhythmGrid}>
          {[
            { label: 'Compact', padding: 'var(--space-3)', desc: 'Dense data, toolbars, inline controls.' },
            { label: 'Standard', padding: 'var(--space-5)', desc: 'Cards, panels, and form groups.' },
            { label: 'Generous', padding: 'var(--space-8)', desc: 'Page sections and editorial moments.' },
          ].map((item) => (
            <div key={item.label} className={styles.rhythmCard}>
              <span className={styles.rhythmLabel}>{item.label}</span>
              <div className={styles.rhythmInner} style={{ padding: item.padding }}>
                <span className={styles.rhythmBlock} />
                <span className={styles.rhythmBlock} />
                <span className={styles.rhythmBlockShort} />
              </div>
              <span className={styles.rhythmDesc}>{item.desc}</span>
              <code className={styles.rhythmValue}>{item.padding}</code>
            </div>
          ))}
        </div>

        <div className={styles.contextList} style={{ marginTop: 'var(--space-6)' }}>
          {contexts.map((context) => (
            <div key={context.label} className={styles.contextRow}>
              <span>{context.label}</span>
              <code>{context.value}</code>
              <span className={styles.contextNote}>{context.note}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="guidance" className="section">
        <div className="sectionHead">
          <span className="kicker">03 · Guidance</span>
          <h2 className="sectionTitle">Using space well</h2>
        </div>

        <div className="prose">
          <ul>
            <li>
              <strong>Proximity is hierarchy.</strong> Space between groups
              should be larger than the space inside them.
            </li>
            <li>
              <strong>Prefer gap over margins</strong> for sibling spacing; it
              composes without collapse surprises.
            </li>
            <li>
              <strong>Stay on the scale.</strong> If a value between steps feels
              necessary, the composition usually needs a different structure,
              not a 7px gap.
            </li>
            <li>
              <strong>Whitespace is not empty.</strong> Remove a border before
              removing the space that made it readable.
            </li>
          </ul>
        </div>
      </section>
    </DocPage>
  )
}
