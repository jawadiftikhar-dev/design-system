import { Link } from 'react-router-dom'
import Badge from '../components/Badge/Badge'
import DocPage from '../components/docs/DocPage'

const foundations = [
  {
    path: '/foundations/color',
    title: 'Color',
    description:
      'A warm neutral palette, indigo brand, four semantic roles, and theme-aware aliases with computed contrast.',
    meta: '20 palette tokens',
  },
  {
    path: '/foundations/typography',
    title: 'Typography',
    description:
      'Three families with distinct jobs: editorial display, interface sans, and a mono for annotations.',
    meta: '3 families · 10 steps',
  },
  {
    path: '/foundations/spacing',
    title: 'Spacing',
    description:
      'A 4px-based rhythm that scales from icon gaps to page-level whitespace.',
    meta: '12 steps',
  },
  {
    path: '/foundations/elevation',
    title: 'Shape & motion',
    description:
      'Radii, shadows, durations, and easing curves used to explain change rather than decorate it.',
    meta: '6 radii · 5 shadows · 5 motion tokens',
  },
]

export default function Foundations() {
  return (
    <DocPage
      eyebrow="Foundations"
      title="The primitives underneath everything"
      description="Tokens are the vocabulary of the system. Every component speaks it, and every value is documented in the place it is defined."
      meta={
        <>
          <Badge variant="brand">tokens.json</Badge>
          <Badge>tokens.css</Badge>
          <Badge variant="success" dot>
            Light + dark
          </Badge>
        </>
      }
      toc={[
        { id: 'pipeline', label: 'The token pipeline' },
        { id: 'index', label: 'Index' },
        { id: 'principles', label: 'Naming principles' },
      ]}
    >
      <section id="pipeline" className="section">
        <div className="sectionHead">
          <span className="kicker">01 · Pipeline</span>
          <h2 className="sectionTitle">One value, one path</h2>
          <p className="sectionDesc">
            Documented values live in JSON. The CSS layer maps them to custom
            properties and adds theme aliases. Components only ever consume the
            variables.
          </p>
        </div>

        <div className="panel">
          <div className="row" style={{ justifyContent: 'space-between', alignItems: 'stretch', gap: 'var(--space-4)' }}>
            {[
              ['01', 'tokens.json', 'Source values, cssVar names, and descriptions.'],
              ['02', 'tokens.css', 'Custom properties + light/dark semantic aliases.'],
              ['03', 'Components', 'Consume var(--token) only, never a literal.'],
            ].map(([number, title, description], index) => (
              <div key={title} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', flex: 1, minWidth: 180 }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                  <span className="kicker">{number}</span>
                  <strong style={{ fontSize: 'var(--text-sm)', color: 'var(--text-primary)' }}>{title}</strong>
                  <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', lineHeight: 1.55 }}>{description}</span>
                </div>
                {index < 2 && (
                  <span aria-hidden="true" style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                    →
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="callout" style={{ marginTop: 'var(--space-5)' }}>
          <span>
            <strong>Verified, not assumed.</strong> A Vitest suite walks{' '}
            <code>tokens.json</code> and asserts that every declared{' '}
            <code>cssVar</code> exists in <code>tokens.css</code>, so the two
            files cannot silently drift.
          </span>
        </div>
      </section>

      <section id="index" className="section">
        <div className="sectionHead">
          <span className="kicker">02 · Index</span>
          <h2 className="sectionTitle">Browse the foundations</h2>
        </div>

        <div className="grid2">
          {foundations.map((foundation) => (
            <Link
              key={foundation.path}
              to={foundation.path}
              className="linkCard"
            >
              <span className="linkCardTitle">{foundation.title}</span>
              <span className="linkCardDesc">{foundation.description}</span>
              <span className="linkCardMeta">{foundation.meta}</span>
            </Link>
          ))}
        </div>
      </section>

      <section id="principles" className="section">
        <div className="sectionHead">
          <span className="kicker">03 · Naming</span>
          <h2 className="sectionTitle">Naming principles</h2>
        </div>

        <div className="prose">
          <ul>
            <li>
              <strong>Role before appearance.</strong> Semantic aliases describe
              intent (<code>--text-secondary</code>, <code>--bg-surface</code>)
              while raw palette tokens describe the material (
              <code>--color-neutral-600</code>).
            </li>
            <li>
              <strong>One namespace per family.</strong> Every variable starts
              with <code>--color-</code>, <code>--text-</code>,{' '}
              <code>--space-</code>, <code>--radius-</code>,{' '}
              <code>--shadow-</code>, or <code>--motion-</code>.
            </li>
            <li>
              <strong>Themes override aliases, never components.</strong> Dark
              mode redefines semantic variables on{' '}
              <code>[data-theme=&apos;dark&apos;]</code>; no component knows
              which theme is active.
            </li>
          </ul>
        </div>
      </section>
    </DocPage>
  )
}
