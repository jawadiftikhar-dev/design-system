import { Link } from 'react-router-dom'
import Badge from '../components/Badge/Badge'
import CodeBlock from '../components/docs/CodeBlock'
import usePageMeta from '../hooks/usePageMeta'
import { primitiveCount } from '../data/components'
import { flatNavigation } from '../data/navigation'
import { SITE } from '../data/site'
import { countTokens, tokens } from '../lib/tokens'
import styles from './Home.module.css'

const quickStart = `import { ThemeProvider } from './context/ThemeProvider'
import ToastProvider from './context/ToastProvider'
import { Button, Input } from './components'
import './styles/tokens.css'

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <Button variant="primary">Ship it</Button>
      </ToastProvider>
    </ThemeProvider>
  )
}`

const principles = [
  {
    title: 'Accessible by default',
    body: 'Labels are wired, focus is visible, dialogs trap and restore it, and motion respects the preference. Accessibility is part of the API, not a later pass.',
  },
  {
    title: 'Tokens over literals',
    body: 'Color, type, spacing, radius, shadow, and timing all resolve through CSS custom properties. Components never hardcode a value that the system already names.',
  },
  {
    title: 'Theme-aware, not inverted',
    body: 'Dark mode is a designed mode with its own surface, border, and semantic text values. It is never a filter flipped over the light theme.',
  },
  {
    title: 'Small surface, sharp edges',
    body: 'Nine primitives, each with a narrow job. Composition happens in patterns rather than by growing every component with one more prop.',
  },
]

const miniComponents = [
  {
    name: 'Button',
    tag: 'Action',
    path: '/components/button',
    preview: (
      <>
        <span className={styles.miniButton}>Primary</span>
        <span className={styles.miniButtonGhost}>Ghost</span>
      </>
    ),
  },
  {
    name: 'Input',
    tag: 'Form',
    path: '/components/input',
    preview: (
      <span className={styles.miniField}>
        <span className={styles.miniLabel}>Email</span>
        <span className={styles.miniInput}>name@studio.dev</span>
      </span>
    ),
  },
  {
    name: 'Select',
    tag: 'Form',
    path: '/components/select',
    preview: (
      <span className={styles.miniField}>
        <span className={styles.miniLabel}>Role</span>
        <span className={styles.miniInput}>
          Product designer <span aria-hidden="true">▾</span>
        </span>
      </span>
    ),
  },
  {
    name: 'Badge',
    tag: 'Status',
    path: '/components',
    preview: (
      <>
        <Badge variant="success" dot>
          Stable
        </Badge>
        <Badge variant="brand">Beta</Badge>
      </>
    ),
  },
  {
    name: 'Tabs',
    tag: 'Navigation',
    path: '/components/tabs',
    preview: (
      <span className={styles.miniTabs}>
        <span className={styles.miniTabActive}>Overview</span>
        <span className={styles.miniTab}>Tokens</span>
        <span className={styles.miniTab}>Props</span>
      </span>
    ),
  },
  {
    name: 'Alert',
    tag: 'Feedback',
    path: '/components/alert',
    preview: (
      <span className={styles.miniAlert}>
        <span className={styles.miniAlertDot} />
        Draft saved locally.
      </span>
    ),
  },
]

export default function Home() {
  usePageMeta({
    title: 'Free React UI Components & Design Tokens',
    description:
      'A free, open-source React design system: 15 accessible primitives, themeable design tokens and a 26-page documentation site built with React 19 and Vite.',
    path: '/',
  })

  return (
    <div className={styles.home}>
      {/* Hero */}
      <section className={styles.hero} aria-labelledby="home-title">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Design System · v{SITE.version}</p>
          <h1 id="home-title" className={styles.title}>
            Every decision,
            <br />
            <em>written down.</em>
          </h1>
          <p className={styles.lead}>
            A theme-aware React design system built from warm neutrals, indigo
            intent, and accessible primitives. The documentation is the system:
            every token, state, and edge case is shown in place.
          </p>

          <div className={styles.heroActions}>
            <Link to="/components" className={styles.actionPrimary}>
              Browse components
            </Link>
            <Link to="/foundations" className={styles.actionSecondary}>
              Read the foundations
            </Link>
          </div>

          <ul className={styles.heroMeta}>
            <li>React 19</li>
            <li>Vite 8</li>
            <li>WCAG 2.2 AA target</li>
            <li>Light + dark</li>
          </ul>
        </div>

        <div className={styles.specimen} aria-hidden="true">
          <div className={styles.specimenHead}>
            <span>Specimen 01</span>
            <span>DS / 2.0</span>
          </div>

          <div className={styles.specimenBlock}>
            <span className={styles.specimenLabel}>Color</span>
            <div className={styles.swatchRow}>
              <span style={{ background: 'var(--color-brand-primary)' }} />
              <span style={{ background: 'var(--color-brand-secondary)' }} />
              <span style={{ background: 'var(--color-semantic-success)' }} />
              <span style={{ background: 'var(--color-semantic-warning)' }} />
              <span style={{ background: 'var(--color-semantic-danger)' }} />
            </div>
            <span className={styles.specimenValue}>var(--color-brand-primary)</span>
          </div>

          <div className={styles.specimenBlock}>
            <span className={styles.specimenLabel}>Type</span>
            <div className={styles.typeRow}>
              <span className={styles.aa}>Aa</span>
              <span className={styles.typeList}>
                Instrument Serif
                <br />
                Inter Tight
                <br />
                JetBrains Mono
              </span>
            </div>
          </div>

          <div className={styles.specimenBlock}>
            <span className={styles.specimenLabel}>Space</span>
            <div className={styles.bars}>
              <span style={{ width: '12%' }} />
              <span style={{ width: '28%' }} />
              <span style={{ width: '48%' }} />
              <span style={{ width: '72%' }} />
              <span style={{ width: '100%' }} />
            </div>
          </div>

          <div className={styles.specimenFoot}>
            <span className={styles.statusDot} />
            All tokens resolved
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className={styles.stats} aria-label="System at a glance">
        <div className={styles.statGrid}>
          <div className={styles.stat}>
            <span className={styles.statValue}>{countTokens(tokens)}</span>
            <span className={styles.statLabel}>Tokens</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statValue}>{primitiveCount}</span>
            <span className={styles.statLabel}>Primitives</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statValue}>2</span>
            <span className={styles.statLabel}>Themes</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statValue}>{flatNavigation.length}</span>
            <span className={styles.statLabel}>Documented pages</span>
          </div>
        </div>
      </section>

      {/* Foundations preview */}
      <section className={styles.indexSection} aria-labelledby="home-foundations">
        <div className={styles.sectionHead}>
          <span className={styles.kicker}>01 · Foundations</span>
          <h2 id="home-foundations" className={styles.sectionTitle}>
            The primitives underneath everything
          </h2>
          <p className={styles.sectionDesc}>
            Color, type, spacing, shape, and motion are defined once and
            consumed everywhere.
          </p>
        </div>

        <div className={styles.foundationGrid}>
          <Link to="/foundations/color" className={styles.foundationCard}>
            <span className={styles.foundationNum}>01</span>
            <span className={styles.foundationName}>Color</span>
            <span className={styles.foundationSwatches}>
              <span style={{ background: 'var(--color-brand-primary)' }} />
              <span style={{ background: 'var(--color-brand-secondary)' }} />
              <span style={{ background: 'var(--color-semantic-success)' }} />
              <span style={{ background: 'var(--color-semantic-warning)' }} />
              <span style={{ background: 'var(--color-semantic-danger)' }} />
              <span style={{ background: 'var(--color-semantic-info)' }} />
            </span>
            <span className={styles.foundationFoot}>
              20 palette tokens · contrast checked
            </span>
          </Link>

          <Link to="/foundations/typography" className={styles.foundationCard}>
            <span className={styles.foundationNum}>02</span>
            <span className={styles.foundationName}>Typography</span>
            <span className={styles.foundationType}>
              <span className={styles.foundationAa}>Aa</span>
              <span className={styles.foundationTypeMeta}>
                3 families · 10 steps · fluid display
              </span>
            </span>
            <span className={styles.foundationFoot}>
              Instrument Serif · Inter Tight · JetBrains Mono
            </span>
          </Link>

          <Link to="/foundations/spacing" className={styles.foundationCard}>
            <span className={styles.foundationNum}>03</span>
            <span className={styles.foundationName}>Spacing</span>
            <span className={styles.foundationBars}>
              <span style={{ width: '10%' }} />
              <span style={{ width: '22%' }} />
              <span style={{ width: '38%' }} />
              <span style={{ width: '62%' }} />
              <span style={{ width: '100%' }} />
            </span>
            <span className={styles.foundationFoot}>
              12 steps · 4px rhythm
            </span>
          </Link>
        </div>
      </section>

      {/* Components preview */}
      <section className={styles.indexSection} aria-labelledby="home-components">
        <div className={styles.sectionHead}>
          <span className={styles.kicker}>02 · Components</span>
          <h2 id="home-components" className={styles.sectionTitle}>
            Small parts, composed well
          </h2>
          <p className={styles.sectionDesc}>
            Each primitive ships with variants, sizes, states, and documented
            keyboard behavior.
          </p>
        </div>

        <div className={styles.componentGrid}>
          {miniComponents.map((component) => (
            <Link
              key={component.name}
              to={component.path}
              className={styles.componentCard}
            >
              <span className={styles.componentPreview}>
                {component.preview}
              </span>
              <span className={styles.componentBody}>
                <span className={styles.componentName}>{component.name}</span>
                <span className={styles.componentTag}>{component.tag}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Principles */}
      <section className={styles.indexSection} aria-labelledby="home-principles">
        <div className={styles.sectionHead}>
          <span className={styles.kicker}>03 · Principles</span>
          <h2 id="home-principles" className={styles.sectionTitle}>
            How the system makes decisions
          </h2>
        </div>

        <ol className={styles.principles}>
          {principles.map((principle, index) => (
            <li key={principle.title} className={styles.principle}>
              <span className={styles.principleNum}>
                {String(index + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className={styles.principleTitle}>{principle.title}</h3>
                <p className={styles.principleBody}>{principle.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Quick start */}
      <section className={styles.indexSection} aria-labelledby="home-quickstart">
        <div className={styles.quickStart}>
          <div className={styles.quickStartCopy}>
            <span className={styles.kicker}>04 · Quick start</span>
            <h2 id="home-quickstart" className={styles.sectionTitle}>
              Wire the providers once
            </h2>
            <p className={styles.sectionDesc}>
              Load the tokens, wrap the app in the theme and toast providers, and
              every primitive below is ready. No CSS-in-JS runtime, no
              configuration file.
            </p>
            <div className={styles.quickStartLinks}>
              <Link to="/getting-started" className={styles.textLink}>
                Installation guide →
              </Link>
              <Link to="/patterns/forms" className={styles.textLink}>
                Forms pattern →
              </Link>
            </div>
          </div>
          <CodeBlock
            code={quickStart}
            language="jsx"
            filename="src/main.jsx"
          />
        </div>
      </section>

      {/* Closing */}
      <section className={styles.closing} aria-labelledby="home-closing">
        <h2 id="home-closing" className={styles.closingTitle}>
          Start with the <em>tokens.</em>
          <br />
          Ship the <em>components.</em>
        </h2>
        <div className={styles.closingActions}>
          <Link to="/getting-started" className={styles.actionPrimary}>
            Get started
          </Link>
          <Link to="/accessibility" className={styles.closingLink}>
            See the accessibility commitment
          </Link>
        </div>
      </section>
    </div>
  )
}
