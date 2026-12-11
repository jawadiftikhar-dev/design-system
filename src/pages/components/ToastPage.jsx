import Badge from '../../components/Badge/Badge'
import Button from '../../components/Button/Button'
import DocPage from '../../components/docs/DocPage'
import Example from '../../components/docs/Example'
import PropsTable from '../../components/docs/PropsTable'
import useToast from '../../context/useToast'

const triggerCode = `const { addToast } = useToast()

<Button
  onClick={() =>
    addToast({
      title: 'Saved',
      message: 'Changes saved to the workspace.',
      variant: 'success',
    })
  }
>
  Success toast
</Button>`

const toastProps = [
  { name: 'toasts', type: 'ToastItem[]', default: '[]', description: 'Queue rendered by the provider.' },
  { name: 'onDismiss', type: '(id: string) => void', description: 'Called by the dismiss button of each toast.' },
]

const hookProps = [
  { name: 'toasts', type: 'ToastItem[]', description: 'Current queue, in display order.' },
  { name: 'addToast', type: '({ title, message, variant, duration }) => string', description: 'Adds a toast. Deduplicates by message + variant and returns the id.' },
  { name: 'removeToast', type: '(id: string) => void', description: 'Removes one toast and clears its timer.' },
  { name: 'clearAllToasts', type: '() => void', description: 'Clears the queue and all pending timers.' },
]

export default function ToastPage() {
  const { addToast, clearAllToasts } = useToast()

  return (
    <DocPage
      eyebrow="Components / Toast"
      title="Toast"
      description="Transient feedback for work that finished elsewhere. Managed by ToastProvider, deduplicated by message, and auto-dismissed with ref-tracked timers."
      meta={
        <>
          <Badge variant="success" dot>
            Stable
          </Badge>
          <Badge>aria-live</Badge>
          <Badge>Provider-managed</Badge>
        </>
      }
      toc={[
        { id: 'triggers', label: 'Triggers' },
        { id: 'queue', label: 'Queue behavior' },
        { id: 'props', label: 'API' },
        { id: 'accessibility', label: 'Accessibility' },
      ]}
    >
      <section id="triggers" className="section">
        <div className="sectionHead">
          <span className="kicker">01 · Triggers</span>
          <h2 className="sectionTitle">Four intents</h2>
          <p className="sectionDesc">
            Each toast carries an intent that maps to a semantic color and a
            live-region politeness.
          </p>
        </div>

        <Example code={triggerCode}>
          <Button
            onClick={() =>
              addToast({
                title: 'Saved',
                message: 'Changes saved to the workspace.',
                variant: 'success',
              })
            }
          >
            Success
          </Button>
          <Button
            variant="secondary"
            onClick={() =>
              addToast({
                title: 'Heads up',
                message: 'Draft saved locally only.',
                variant: 'warning',
              })
            }
          >
            Warning
          </Button>
          <Button
            variant="secondary"
            error
            onClick={() =>
              addToast({
                title: 'Upload failed',
                message: 'Could not reach the asset server.',
                variant: 'error',
              })
            }
          >
            Error
          </Button>
          <Button
            variant="ghost"
            onClick={() =>
              addToast({
                title: 'Sync started',
                message: 'Fetching the latest design tokens.',
                variant: 'info',
              })
            }
          >
            Info
          </Button>
        </Example>
      </section>

      <section id="queue" className="section">
        <div className="sectionHead">
          <span className="kicker">02 · Queue</span>
          <h2 className="sectionTitle">Stacked, deduplicated, cleaned up</h2>
          <p className="sectionDesc">
            Fire three at once, or press Success twice to watch the timer reset
            instead of stacking a duplicate.
          </p>
        </div>

        <Example>
          <Button
            onClick={() => {
              addToast({
                title: 'Sync started',
                message: 'Fetching latest design tokens…',
                variant: 'info',
              })
              addToast({
                title: 'Cache warning',
                message: 'Local preview tokens are one version behind.',
                variant: 'warning',
              })
              addToast({
                title: 'Publish complete',
                message: 'Component library updated.',
                variant: 'success',
              })
            }}
          >
            Fire three toasts
          </Button>
          <Button variant="ghost" onClick={clearAllToasts}>
            Clear queue
          </Button>
        </Example>
      </section>

      <section id="props" className="section">
        <div className="sectionHead">
          <span className="kicker">03 · API</span>
          <h2 className="sectionTitle">Two pieces</h2>
        </div>

        <div className="stack">
          <PropsTable rows={hookProps} caption="useToast()" />
          <PropsTable rows={toastProps} caption="<Toast /> (rendered by the provider)" />
        </div>
      </section>

      <section id="accessibility" className="section">
        <div className="sectionHead">
          <span className="kicker">04 · Accessibility</span>
          <h2 className="sectionTitle">What is guaranteed</h2>
        </div>

        <div className="prose">
          <ul>
            <li>
              The viewport is an <code>aria-live=&quot;polite&quot;</code> region;
              each toast is a <code>status</code>, and errors use{' '}
              <code>alert</code>.
            </li>
            <li>
              Toasts never contain the only path to an action. Anything critical
              must also exist on the page.
            </li>
            <li>
              Dismiss buttons have an accessible name and a visible focus ring.
            </li>
            <li>
              Timers are tracked in a ref and cleared on unmount and on manual
              dismissal - no state updates after teardown.
            </li>
            <li>
              Toasts are transient by design: they do not trap focus and do not
              block the page.
            </li>
          </ul>
        </div>
      </section>
    </DocPage>
  )
}
