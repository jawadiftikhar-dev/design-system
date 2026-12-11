import { useState } from 'react'
import Alert from '../../components/Alert/Alert'
import Badge from '../../components/Badge/Badge'
import DocPage from '../../components/docs/DocPage'
import Example from '../../components/docs/Example'
import PropsTable from '../../components/docs/PropsTable'

const variantsCode = `<Alert title="Heads up" variant="info">
  Draft tokens are synced every five minutes.
</Alert>

<Alert title="Published" variant="success">
  Design system v2.1 is live.
</Alert>

<Alert title="Deprecated" variant="warning">
  \`Card\` prop \`body\` will be removed in v3.
</Alert>

<Alert title="Upload failed" variant="danger">
  The asset server returned a 503.
</Alert>`

const dismissCode = `const [visible, setVisible] = useState(true)

{visible && (
  <Alert variant="info" title="Tip" onDismiss={() => setVisible(false)}>
    Press the close control to dismiss this message.
  </Alert>
)}`

const props = [
  { name: 'title', type: 'ReactNode', description: 'Short summary line, rendered in the stronger text color.' },
  { name: 'children', type: 'ReactNode', description: 'Supporting message or details.' },
  { name: 'variant', type: "'info' | 'success' | 'warning' | 'danger'", default: "'info'", description: 'Intent, mapped to color and ARIA role.' },
  { name: 'onDismiss', type: '() => void', description: 'Shows a dismiss button when provided.' },
  { name: 'className', type: 'string', default: "''", description: 'Extra classes on the root element.' },
  { name: '...rest', type: 'HTMLAttributes', description: 'Forwarded to the root <div>.' },
]

export default function AlertPage() {
  const [visible, setVisible] = useState(true)

  return (
    <DocPage
      eyebrow="Components / Alert"
      title="Alert"
      description="An inline message for state that belongs in the page flow: a saved draft, a failed request, a deprecation. It is not a toast and it does not disappear on its own."
      meta={
        <>
          <Badge variant="success" dot>
            Stable
          </Badge>
          <Badge>4 intents</Badge>
          <Badge>Dismissible</Badge>
        </>
      }
      toc={[
        { id: 'variants', label: 'Variants' },
        { id: 'dismiss', label: 'Dismiss' },
        { id: 'props', label: 'Props' },
        { id: 'accessibility', label: 'Accessibility' },
      ]}
    >
      <section id="variants" className="section">
        <div className="sectionHead">
          <span className="kicker">01 · Variants</span>
          <h2 className="sectionTitle">Four intents</h2>
          <p className="sectionDesc">
            Info and success are polite; warning is caution; danger is assertive.
          </p>
        </div>

        <Example layout="stretch" code={variantsCode}>
          <Alert title="Heads up" variant="info">
            Draft tokens are synced every five minutes.
          </Alert>
          <Alert title="Published" variant="success">
            Design System v2.1 is live.
          </Alert>
          <Alert title="Deprecated" variant="warning">
            <code>Card</code> prop <code>body</code> will be removed in v3.
          </Alert>
          <Alert title="Upload failed" variant="danger">
            The asset server returned a 503.
          </Alert>
        </Example>
      </section>

      <section id="dismiss" className="section">
        <div className="sectionHead">
          <span className="kicker">02 · Dismiss</span>
          <h2 className="sectionTitle">Optional close control</h2>
        </div>

        <Example layout="stretch" code={dismissCode}>
          {visible ? (
            <Alert
              variant="info"
              title="Tip"
              onDismiss={() => setVisible(false)}
            >
              Press the close control to dismiss this message.
            </Alert>
          ) : (
            <span className="mono">Dismissed - reload the page to bring it back.</span>
          )}
        </Example>
      </section>

      <section id="props" className="section">
        <div className="sectionHead">
          <span className="kicker">03 · Props</span>
          <h2 className="sectionTitle">API</h2>
        </div>
        <PropsTable rows={props} caption="Alert" />
      </section>

      <section id="accessibility" className="section">
        <div className="sectionHead">
          <span className="kicker">04 · Accessibility</span>
          <h2 className="sectionTitle">What is guaranteed</h2>
        </div>
        <div className="prose">
          <ul>
            <li>
              <code>danger</code> renders <code>role=&quot;alert&quot;</code>{' '}
              (assertive); other intents use{' '}
              <code>role=&quot;status&quot;</code> (polite).
            </li>
            <li>
              The icon is decorative (<code>aria-hidden</code>) - the text
              carries the meaning, never the color alone.
            </li>
            <li>
              The dismiss button has an accessible name and a visible focus
              ring.
            </li>
            <li>
              Alerts stay in the flow; nothing critical should be delivered only
              as a transient toast.
            </li>
          </ul>
        </div>
      </section>
    </DocPage>
  )
}
