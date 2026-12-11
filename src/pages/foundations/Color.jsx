import Badge from '../../components/Badge/Badge'
import DocPage from '../../components/docs/DocPage'
import useToast from '../../context/useToast'
import useCopyToClipboard from '../../hooks/useCopyToClipboard'
import {
  bestTextColor,
  contrastRatio,
  formatRatio,
  wcagLevel,
} from '../../lib/contrast'
import { tokens } from '../../lib/tokens'
import styles from './Foundations.module.css'

const groupLabels = {
  brand: 'Brand & accent',
  semantic: 'Semantic',
  neutral: 'Neutral',
}

const themeRoles = [
  { label: 'Canvas', cssVar: '--bg-canvas', kind: 'surface' },
  { label: 'Surface', cssVar: '--bg-surface', kind: 'surface' },
  { label: 'Subtle fill', cssVar: '--bg-subtle', kind: 'surface' },
  { label: 'Border', cssVar: '--border-subtle', kind: 'surface' },
  { label: 'Text primary', cssVar: '--text-primary', kind: 'text' },
  { label: 'Text secondary', cssVar: '--text-secondary', kind: 'text' },
  { label: 'Accent text', cssVar: '--accent-text', kind: 'text' },
  { label: 'Brand fill', cssVar: '--color-brand-primary', kind: 'surface' },
]

function levelBadge(ratio) {
  const level = wcagLevel(ratio)
  const variant =
    level === 'Fail' ? 'danger' : level === 'AA Large' ? 'warning' : 'success'
  return (
    <Badge variant={variant} className={styles.levelBadge}>
      {level}
    </Badge>
  )
}

export default function Color() {
  const copy = useCopyToClipboard()
  const { addToast } = useToast()

  const handleCopy = async (text) => {
    const copied = await copy(text)
    addToast({
      title: copied ? 'Copied' : 'Copy failed',
      message: text,
      variant: copied ? 'success' : 'error',
      duration: 2000,
    })
  }

  return (
    <DocPage
      eyebrow="Foundations / Color"
      title="Color"
      description="A warm neutral canvas, an indigo voice, and four semantic roles. Every swatch is paired with its variable name and measured contrast."
      meta={
        <>
          <Badge variant="brand">20 palette tokens</Badge>
          <Badge>2 themes</Badge>
          <Badge variant="success" dot>
            Contrast computed live
          </Badge>
        </>
      }
      toc={[
        { id: 'palette', label: 'Palette' },
        { id: 'aliases', label: 'Theme aliases' },
        { id: 'usage', label: 'Usage guidance' },
      ]}
    >
      <section id="palette" className="section">
        <div className="sectionHead">
          <span className="kicker">01 · Palette</span>
          <h2 className="sectionTitle">Raw tokens</h2>
          <p className="sectionDesc">
            Click any swatch to copy its <code>var()</code> reference. Contrast
            is measured against pure white and pure black, so you can see which
            text color is safe on top.
          </p>
        </div>

        {Object.entries(tokens.colors).map(([groupKey, entries]) => (
          <div key={groupKey} className={styles.group}>
            <div className={styles.groupHead}>
              <h3 className={styles.groupTitle}>{groupLabels[groupKey]}</h3>
              <span className={styles.groupCount}>
                {String(Object.keys(entries).length).padStart(2, '0')}
              </span>
            </div>

            <div className={styles.swatchGrid}>
              {Object.entries(entries).map(([name, token]) => {
                const onWhite = contrastRatio(token.value, '#ffffff')
                const onBlack = contrastRatio(token.value, '#000000')
                return (
                  <button
                    key={name}
                    type="button"
                    className={styles.swatchCard}
                    onClick={() => handleCopy(`var(${token.cssVar})`)}
                    aria-label={`Copy var(${token.cssVar})`}
                  >
                    <span
                      className={styles.swatchColor}
                      style={{
                        backgroundColor: token.value,
                        color: bestTextColor(token.value),
                      }}
                    >
                      <span className={styles.swatchHex}>{token.value}</span>
                      <span className={styles.swatchCopy}>Copy var()</span>
                    </span>

                    <span className={styles.swatchMeta}>
                      <span className={styles.swatchTop}>
                        <span className={styles.swatchName}>{name}</span>
                        {token.darkValue && (
                          <span
                            className={styles.darkChip}
                            title={`Dark theme: ${token.darkValue}`}
                          >
                            <span
                              className={styles.darkDot}
                              style={{ backgroundColor: token.darkValue }}
                            />
                            {token.darkValue}
                          </span>
                        )}
                      </span>
                      <code className={styles.swatchVar}>{token.cssVar}</code>
                      <span className={styles.swatchDesc}>
                        {token.description}
                      </span>

                      <span className={styles.contrastRow}>
                        <span className={styles.contrastItem}>
                          <span className={styles.contrastLabel}>on white</span>
                          <span className={styles.contrastValue}>
                            {formatRatio(onWhite)}
                          </span>
                          {levelBadge(onWhite)}
                        </span>
                        <span className={styles.contrastItem}>
                          <span className={styles.contrastLabel}>on black</span>
                          <span className={styles.contrastValue}>
                            {formatRatio(onBlack)}
                          </span>
                          {levelBadge(onBlack)}
                        </span>
                      </span>
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </section>

      <section id="aliases" className="section">
        <div className="sectionHead">
          <span className="kicker">02 · Aliases</span>
          <h2 className="sectionTitle">Semantic roles, both themes</h2>
          <p className="sectionDesc">
            These are the variables components actually consume. Each panel is
            scoped with <code>data-theme</code>, so both themes render at once
            using the real token values.
          </p>
        </div>

        <div className={styles.themeGrid}>
          {['light', 'dark'].map((theme) => (
            <div
              key={theme}
              className={styles.themePanel}
              data-theme={theme}
            >
              <div className={styles.themeHead}>
                <span className={styles.themeTitle}>
                  {theme === 'light' ? 'Light' : 'Dark'}
                </span>
                <code className={styles.themeAttr}>
                  data-theme=&quot;{theme}&quot;
                </code>
              </div>

              {themeRoles.map((role) => (
                <div key={role.cssVar} className={styles.themeRow}>
                  <span
                    className={styles.themeChip}
                    style={
                      role.kind === 'text'
                        ? { color: `var(${role.cssVar})` }
                        : { backgroundColor: `var(${role.cssVar})` }
                    }
                    aria-hidden="true"
                  >
                    {role.kind === 'text' ? 'Ag' : ''}
                  </span>
                  <span className={styles.themeLabel}>{role.label}</span>
                  <code className={styles.themeVar}>{role.cssVar}</code>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section id="usage" className="section">
        <div className="sectionHead">
          <span className="kicker">03 · Usage</span>
          <h2 className="sectionTitle">Choosing a color</h2>
        </div>

        <div className="prose">
          <ul>
            <li>
              <strong>Use aliases in components.</strong>{' '}
              <code>var(--text-secondary)</code> survives a theme change; a raw
              hex does not.
            </li>
            <li>
              <strong>Use raw palette tokens for documentation and charts</strong>{' '}
              where you need a fixed material color, as on this page.
            </li>
            <li>
              <strong>Never rely on color alone.</strong> Pair semantic color
              with an icon, label, or text.
            </li>
            <li>
              <strong>Check the ratio.</strong> Body text needs 4.5:1; large text
              and UI boundaries need 3:1.
            </li>
          </ul>
        </div>

        <div className={`${styles.doDontGrid}`} style={{ marginTop: 'var(--space-6)' }}>
          <div className={`${styles.doCard} ${styles.doCardGood}`}>
            <span className={styles.doLabel}>Do</span>
            <p>
              Pair a soft background with its matching semantic text token for
              status badges.
            </p>
            <div className="row">
              <Badge variant="success" dot>
                Stable
              </Badge>
              <Badge variant="warning">Deprecated</Badge>
              <Badge variant="danger">Breaking</Badge>
            </div>
          </div>
          <div className={`${styles.doCard} ${styles.doCardBad}`}>
            <span className={styles.doLabel}>Don&apos;t</span>
            <p>
              Put white text on the warning color, or use a light neutral as a
              text color on the canvas.
            </p>
            <div className="row">
              <span className={styles.badSample}>Low contrast</span>
              <span className={styles.badSampleTwo}>Hard to read</span>
            </div>
          </div>
        </div>
      </section>
    </DocPage>
  )
}
