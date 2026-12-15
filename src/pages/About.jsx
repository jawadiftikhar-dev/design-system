import Badge from '../components/Badge/Badge'
import DocPage from '../components/docs/DocPage'

const stack = [
  ['React 19', 'Function components, hooks, portals, React 19 ref-as-prop.'],
  ['Vite 8', 'Dev server, production build, JSON imports.'],
  ['React Router 7', 'Client-side routing for the documentation site.'],
  ['CSS Modules', 'Scoped component styles; global token layer.'],
  ['Vitest + Testing Library', 'Unit tests for behavior, contrast math, and token sync.'],
  ['Fontsource', 'Self-hosted Instrument Serif, Inter Tight, and JetBrains Mono.'],
]

export default function About() {
  return (
    <DocPage
      eyebrow="Guidance"
      title="About"
      description="Design System is a small, opinionated React system: tokens as the source of truth, accessible primitives, and documentation that is part of the product."
      meta={
        <>
          <Badge variant="brand">v2.0.0</Badge>
          <Badge>React 19</Badge>
          <Badge>Vite 8</Badge>
        </>
      }
      toc={[
        { id: 'what', label: 'What this is' },
        { id: 'stack', label: 'Stack' },
        { id: 'source', label: 'Source & credits' },
      ]}
    >
      <section id="what" className="section">
        <div className="sectionHead">
          <span className="kicker">01 · Purpose</span>
          <h2 className="sectionTitle">A system you can read</h2>
        </div>

        <div className="prose">
          <p>
            Most design systems fail at the same place: the code and the
            documentation disagree. Here the token source, the CSS layer, and
            the docs all point at the same JSON, and a test fails when they
            drift.
          </p>
          <p>
            The system is intentionally small: fifteen primitives, three type
            families, one spacing rhythm, and two themes. Composition happens in
            patterns (see <a href="/patterns/forms">Forms</a>) rather than by
            growing every component with one more prop.
          </p>
          <p>
            It is a working library, not a published npm package. There is no
            npm release; consume the source directly, download it from GitHub,
            or fork it.
          </p>
        </div>
      </section>

      <section id="stack" className="section">
        <div className="sectionHead">
          <span className="kicker">02 · Stack</span>
          <h2 className="sectionTitle">Built with</h2>
        </div>

        <div className="grid2">
          {stack.map(([name, description]) => (
            <div key={name} className="panel">
              <strong style={{ display: 'block', fontSize: 'var(--text-sm)', marginBottom: 'var(--space-1)' }}>
                {name}
              </strong>
              <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>
                {description}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section id="source" className="section">
        <div className="sectionHead">
          <span className="kicker">03 · Source</span>
          <h2 className="sectionTitle">Repository and credits</h2>
        </div>

        <div className="prose">
          <ul>
            <li>
              <strong>Source:</strong>{' '}
              <a
                href="https://github.com/jawadiftikhar-dev/design-system-template"
                target="_blank"
                rel="noreferrer"
              >
                github.com/jawadiftikhar-dev/design-system-template
              </a>
            </li>
            <li>
              <strong>Typefaces:</strong> Instrument Serif, Inter Tight, and
              JetBrains Mono, self-hosted through Fontsource and licensed under
              the SIL Open Font License.
            </li>
            <li>
              <strong>Icons:</strong> hand-drawn inline SVG - no icon library is
              bundled.
            </li>
            <li>
              <strong>Deployment:</strong> the static build deploys to GitHub
              Pages through an Actions workflow (with an SPA fallback), and to
              Netlify with the same output.
            </li>
            <li>
              <strong>Maintained by:</strong>{' '}
              <a
                href="https://www.jawadiftikhar.com"
                target="_blank"
                rel="noreferrer"
              >
                Jawad Iftikhar
              </a>{' '}
              - available for custom product work at{' '}
              <a href="mailto:hello@jawadiftikhar.com">hello@jawadiftikhar.com</a>.
            </li>
          </ul>
        </div>
      </section>
    </DocPage>
  )
}
