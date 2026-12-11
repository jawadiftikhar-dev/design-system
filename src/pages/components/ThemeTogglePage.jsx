import Badge from '../../components/Badge/Badge'
import DocPage from '../../components/docs/DocPage'
import Example from '../../components/docs/Example'
import PropsTable from '../../components/docs/PropsTable'
import ThemeToggle from '../../components/ThemeToggle/ThemeToggle'
import useTheme from '../../context/useTheme'

const props = [
  { name: 'showLabel', type: 'boolean', default: 'true', description: 'Shows the text label next to the icon.' },
  { name: 'className', type: 'string', default: "''", description: 'Extra classes merged onto the button.' },
  { name: '...rest', type: 'ButtonHTMLAttributes', description: 'Forwarded to the underlying <button>.' },
]

export default function ThemeTogglePage() {
  const { theme, setTheme } = useTheme()

  return (
    <DocPage
      eyebrow="Components / Theme toggle"
      title="Theme toggle"
      description="The control for the only global preference the system owns: light or dark. It reads and writes ThemeProvider state and never touches the DOM directly."
      meta={
        <>
          <Badge variant="success" dot>
            Stable
          </Badge>
          <Badge>aria-pressed</Badge>
          <Badge>Persisted</Badge>
        </>
      }
      toc={[
        { id: 'demo', label: 'Demo' },
        { id: 'how-theme-works', label: 'How theming works' },
        { id: 'props', label: 'Props' },
        { id: 'accessibility', label: 'Accessibility' },
      ]}
    >
      <section id="demo" className="section">
        <div className="sectionHead">
          <span className="kicker">01 · Demo</span>
          <h2 className="sectionTitle">Two renderings</h2>
          <p className="sectionDesc">
            With a label in settings, icon-only in the header.
          </p>
        </div>

        <Example>
          <ThemeToggle />
          <ThemeToggle showLabel={false} />
        </Example>
      </section>

      <section id="how-theme-works" className="section">
        <div className="sectionHead">
          <span className="kicker">02 · Theming</span>
          <h2 className="sectionTitle">One attribute, two token sets</h2>
          <p className="sectionDesc">
            The current theme is <code>data-theme</code> on the{' '}
            <code>&lt;html&gt;</code> element. Everything else is CSS
            variables.
          </p>
        </div>

        <div className="prose">
          <ul>
            <li>
              <strong>Resolution order:</strong> saved preference in{' '}
              <code>localStorage[&apos;ds-theme&apos;]</code>, then the OS
              preference, then light.
            </li>
            <li>
              <strong>No flash:</strong> an inline script in{' '}
              <code>index.html</code> applies the attribute before first paint;
              the provider adopts it.
            </li>
            <li>
              <strong>System sync:</strong> if the user has never chosen
              manually, the provider follows OS changes live.
            </li>
            <li>
              <strong>Programmatic control:</strong>{' '}
              <code>const { '{' }theme, setTheme, toggleTheme{'}' } = useTheme()</code>.
            </li>
          </ul>

          <p>
            Right now the active theme is <strong>{theme}</strong>.{' '}
            <button
              type="button"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              style={{
                border: 0,
                background: 'none',
                padding: 0,
                font: 'inherit',
                color: 'var(--accent-text)',
                textDecoration: 'underline',
                textUnderlineOffset: '0.2em',
              }}
            >
              Switch it from this sentence
            </button>{' '}
            to see the page repaint.
          </p>
        </div>
      </section>

      <section id="props" className="section">
        <div className="sectionHead">
          <span className="kicker">03 · Props</span>
          <h2 className="sectionTitle">API</h2>
        </div>

        <PropsTable rows={props} caption="ThemeToggle" />
      </section>

      <section id="accessibility" className="section">
        <div className="sectionHead">
          <span className="kicker">04 · Accessibility</span>
          <h2 className="sectionTitle">What is guaranteed</h2>
        </div>

        <div className="prose">
          <ul>
            <li>
              The button exposes <code>aria-pressed</code> reflecting whether dark
              mode is active.
            </li>
            <li>
              An <code>aria-label</code> describes the action (“Switch to light
              mode”), and the icon is hidden from assistive tech.
            </li>
            <li>
              In icon-only mode the control keeps a 36px hit area and a visible
              focus ring; pair it with enough surrounding spacing on touch
              layouts.
            </li>
          </ul>
        </div>
      </section>
    </DocPage>
  )
}
