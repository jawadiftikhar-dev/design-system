import Badge from '../../components/Badge/Badge'
import DocPage from '../../components/docs/DocPage'
import { tokens } from '../../lib/tokens'
import styles from './Foundations.module.css'

const maxDuration = 400

export default function Elevation() {
  const easingEntries = Object.entries(tokens.motion).filter(([, token]) =>
    token.cssVar.includes('ease')
  )
  const durationEntries = Object.entries(tokens.motion).filter(
    ([, token]) => !token.cssVar.includes('ease')
  )

  return (
    <DocPage
      eyebrow="Foundations / Shape & motion"
      title="Shape & motion"
      description="Radii soften edges, shadows communicate layering, and motion explains change. Each token has one job and a documented reason to exist."
      meta={
        <>
          <Badge variant="brand">6 radii</Badge>
          <Badge>5 shadows</Badge>
          <Badge>5 motion tokens</Badge>
        </>
      }
      toc={[
        { id: 'radii', label: 'Radii' },
        { id: 'shadows', label: 'Elevation' },
        { id: 'motion', label: 'Motion' },
        { id: 'guidance', label: 'Guidance' },
      ]}
    >
      <section id="radii" className="section">
        <div className="sectionHead">
          <span className="kicker">01 · Radii</span>
          <h2 className="sectionTitle">Corners with intent</h2>
          <p className="sectionDesc">
            Small radii for controls, medium for cards, large for floating
            surfaces, full for pills and avatars.
          </p>
        </div>

        <div className={styles.radiusGrid}>
          {Object.entries(tokens.radii).map(([key, token]) => (
            <div key={key} className={styles.radiusCard}>
              <span
                className={styles.radiusVisual}
                style={{ borderRadius: `var(${token.cssVar})` }}
                aria-hidden="true"
              />
              <span className={styles.radiusMeta}>
                <span className={styles.radiusName}>{key}</span>
                <code className={styles.radiusValue}>{token.value}</code>
              </span>
            </div>
          ))}
        </div>
      </section>

      <section id="shadows" className="section">
        <div className="sectionHead">
          <span className="kicker">02 · Elevation</span>
          <h2 className="sectionTitle">Layers, not decoration</h2>
          <p className="sectionDesc">
            Shadows are quiet and warm-tinted. They signal what floats above
            what: cards, popovers, dialogs, and toasts.
          </p>
        </div>

        <div className={styles.shadowGrid}>
          {Object.entries(tokens.shadows).map(([key, token]) => (
            <div key={key} className={styles.shadowCard}>
              <span
                className={styles.shadowVisual}
                style={{ boxShadow: `var(${token.cssVar})` }}
                aria-hidden="true"
              />
              <span className={styles.shadowMeta}>
                <span className={styles.shadowName}>{key}</span>
                <code className={styles.shadowVar}>{token.cssVar}</code>
              </span>
              <code className={styles.shadowValue}>{token.value}</code>
            </div>
          ))}
        </div>
      </section>

      <section id="motion" className="section">
        <div className="sectionHead">
          <span className="kicker">03 · Motion</span>
          <h2 className="sectionTitle">Motion with a reason</h2>
          <p className="sectionDesc">
            Durations are short by design. Easing curves are shown live; every
            animation collapses under{' '}
            <code>prefers-reduced-motion</code>.
          </p>
        </div>

        <div className={styles.motionList}>
          {easingEntries.map(([key, token]) => (
            <div key={key} className={styles.motionRow}>
              <div className={styles.motionMeta}>
                <span className={styles.motionName}>{key}</span>
                <code className={styles.motionVar}>{token.cssVar}</code>
                <span className={styles.motionSpecs}>{token.value}</span>
              </div>

              <div className={styles.motionTrack} aria-hidden="true">
                <span
                  className={styles.motionFill}
                  style={{ animationTimingFunction: `var(${token.cssVar})` }}
                />
              </div>

              <p className={styles.motionUsage}>{token.usage}</p>
            </div>
          ))}
        </div>

        <div className={styles.durationList}>
          {durationEntries.map(([key, token]) => (
            <div key={key} className={styles.durationRow}>
              <span className={styles.durationName}>{key}</span>
              <span className={styles.durationTrack} aria-hidden="true">
                <span
                  className={styles.durationBar}
                  style={{
                    width: `${(parseInt(token.value, 10) / maxDuration) * 100}%`,
                  }}
                />
              </span>
              <code className={styles.durationValue}>{token.value}</code>
            </div>
          ))}
        </div>
      </section>

      <section id="guidance" className="section">
        <div className="sectionHead">
          <span className="kicker">04 · Guidance</span>
          <h2 className="sectionTitle">Rules for both</h2>
        </div>

        <div className="prose">
          <ul>
            <li>
              <strong>Motion explains change</strong> or it does not ship.
              Micro-interactions run 120ms; panels 200–320ms.
            </li>
            <li>
              <strong>Animate transform, opacity, and filter.</strong> Never
              animate width, height, top, or left for layout motion.
            </li>
            <li>
              <strong>Provide a reduced-motion path.</strong> The base stylesheet
              removes non-essential motion globally.
            </li>
            <li>
              <strong>One elevation step per layer.</strong> Do not stack a
              shadow on a shadow; nested surfaces should read as flat or inset.
            </li>
          </ul>
        </div>
      </section>
    </DocPage>
  )
}
