import Badge from '../components/Badge/Badge'
import DocPage from '../components/docs/DocPage'

export default function Accessibility() {
  return (
    <DocPage
      eyebrow="Guidance"
      title="Accessibility"
      description="The system targets WCAG 2.2 AA. This page records what that means here, what is guaranteed by the primitives, and what still depends on how you compose them."
      meta={
        <>
          <Badge variant="brand">WCAG 2.2 AA target</Badge>
          <Badge>Keyboard first</Badge>
          <Badge variant="success" dot>
            Reduced motion supported
          </Badge>
        </>
      }
      toc={[
        { id: 'commitments', label: 'Commitments' },
        { id: 'per-component', label: 'Per component' },
        { id: 'testing', label: 'Testing checklist' },
        { id: 'boundaries', label: 'Boundaries' },
      ]}
    >
      <section id="commitments" className="section">
        <div className="sectionHead">
          <span className="kicker">01 · Commitments</span>
          <h2 className="sectionTitle">What the system promises</h2>
        </div>

        <div className="prose">
          <ul>
            <li>
              <strong>Keyboard reachable.</strong> Every interactive element can
              be reached and operated with a keyboard, in a logical order.
            </li>
            <li>
              <strong>Visible focus.</strong> Focus is never removed; it is
              restyled with a high-contrast ring.
            </li>
            <li>
              <strong>Semantics first.</strong> Native elements are used before
              ARIA. ARIA only fills gaps that HTML cannot express.
            </li>
            <li>
              <strong>State is announced.</strong> Invalid fields, busy buttons,
              pressed toggles, dialogs, and live regions expose their state.
            </li>
            <li>
              <strong>Motion respects preference.</strong> Non-essential
              animation collapses under <code>prefers-reduced-motion</code>.
            </li>
            <li>
              <strong>Zoom and reflow.</strong> Layouts use rem-based type and
              fluid grids; no fixed height clips translated or zoomed text.
            </li>
            <li>
              <strong>Contrast.</strong> Documented palette tokens publish their
              measured ratios; text pairings target 4.5:1, large text and UI
              boundaries 3:1.
            </li>
          </ul>
        </div>
      </section>

      <section id="per-component" className="section">
        <div className="sectionHead">
          <span className="kicker">02 · Per component</span>
          <h2 className="sectionTitle">Where the details live</h2>
          <p className="sectionDesc">
            Each component page ends with its own accessibility section. In
            short:
          </p>
        </div>

        <div className="grid2">
          {[
            ['Alert', 'Status/alert roles, decorative icon, labeled dismiss.'],
            ['Button', 'Native button semantics, aria-busy, aria-invalid, focus ring.'],
            ['Checkbox', 'Native input, real label, described errors.'],
            ['Input', 'Linked label, described-by helper/error, alert errors.'],
            ['Select', 'Native select, linked label, disabled placeholder.'],
            ['Card', 'Article landmark, header/footer slots, no nested interactives.'],
            ['Modal', 'Dialog semantics, inert background, trap, Escape, focus restore.'],
            ['Switch', 'role="switch", label association, focus ring on the track.'],
            ['Tabs', 'Roving tab index, arrow/Home/End keys, linked panels.'],
            ['Textarea', 'Linked label, described errors, vertical resize only.'],
            ['Toast', 'Polite live region, status/alert roles, labeled dismiss.'],
            ['Tooltip', 'Hover + focus, aria-describedby, Escape dismisses.'],
            ['Theme toggle', 'aria-pressed state and an action-oriented label.'],
          ].map(([name, description]) => (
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

      <section id="testing" className="section">
        <div className="sectionHead">
          <span className="kicker">03 · Testing</span>
          <h2 className="sectionTitle">A checklist that catches real bugs</h2>
        </div>

        <div className="prose">
          <ol>
            <li>Tab through the whole page. Focus must be visible and never trapped outside a dialog.</li>
            <li>Open and close a dialog: focus moves in, cycles, and returns to the trigger.</li>
            <li>Submit an empty form: errors are announced, summarized, and linked.</li>
            <li>Toggle the theme: borders and text keep their contrast in both modes.</li>
            <li>Set the OS to reduced motion: nothing essential disappears.</li>
            <li>Zoom to 200%: no horizontal scrolling for text content, nothing clipped.</li>
            <li>Run a screen reader over the primary flow (NVDA on Windows, VoiceOver on macOS).</li>
            <li>Check the console: no errors, no failed requests.</li>
          </ol>
        </div>
      </section>

      <section id="boundaries" className="section">
        <div className="sectionHead">
          <span className="kicker">04 · Boundaries</span>
          <h2 className="sectionTitle">Honest limits</h2>
        </div>

        <div className="callout calloutWarning">
          <span>
            <strong>The system cannot guarantee everything.</strong> The native
            select popup and mobile pickers are controlled by the browser.
            Contrast of custom content depends on which tokens you choose.{' '}
            <code>inert</code> requires a modern browser (it is widely supported
            now, but it is not a polyfill). Automated checks are evidence, not
            proof: manual keyboard and screen-reader passes remain required.
          </span>
        </div>
      </section>
    </DocPage>
  )
}
