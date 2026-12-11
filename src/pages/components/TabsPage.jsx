import Badge from '../../components/Badge/Badge'
import DocPage from '../../components/docs/DocPage'
import Example from '../../components/docs/Example'
import PropsTable from '../../components/docs/PropsTable'
import Tabs from '../../components/Tabs/Tabs'

const basicCode = `<Tabs
  items={[
    { value: 'overview', label: 'Overview', content: <p>…</p> },
    { value: 'tokens', label: 'Tokens', content: <p>…</p> },
    { value: 'props', label: 'Props', content: <p>…</p> },
  ]}
/>`

const disabledCode = `<Tabs
  defaultValue="installed"
  items={[
    { value: 'installed', label: 'Installed', content: <p>Ready.</p> },
    { value: 'updates', label: 'Updates', content: <p>2 updates.</p> },
    { value: 'billing', label: 'Billing', disabled: true, content: null },
  ]}
/>`

const props = [
  { name: 'items', type: 'Array<{ value, label, content?, disabled? }>', default: '[]', required: true, description: 'Tabs and their panels.' },
  { name: 'defaultValue', type: 'string', description: 'Initially selected tab for uncontrolled use.' },
  { name: 'value', type: 'string', description: 'Controlled selected value.' },
  { name: 'onChange', type: '(value: string) => void', description: 'Called when a tab is selected by click or keyboard.' },
  { name: 'label', type: 'string', default: "'Tabs'", description: 'Accessible name for the tablist.' },
  { name: 'className', type: 'string', default: "''", description: 'Extra classes on the root.' },
]

export default function TabsPage() {
  return (
    <DocPage
      eyebrow="Components / Tabs"
      title="Tabs"
      description="Switch between related views without leaving the page. Built on the ARIA tabs pattern with a roving tab index, arrow-key navigation, and linked panels."
      meta={
        <>
          <Badge variant="success" dot>
            Stable
          </Badge>
          <Badge>Keyboard driven</Badge>
          <Badge>Controlled or not</Badge>
        </>
      }
      toc={[
        { id: 'basic', label: 'Basic' },
        { id: 'disabled', label: 'Disabled tab' },
        { id: 'props', label: 'Props' },
        { id: 'accessibility', label: 'Accessibility' },
      ]}
    >
      <section id="basic" className="section">
        <div className="sectionHead">
          <span className="kicker">01 · Basic</span>
          <h2 className="sectionTitle">Three panels</h2>
          <p className="sectionDesc">
            Click a tab, or focus one and use ← →, Home, and End.
          </p>
        </div>

        <Example layout="stretch" code={basicCode}>
          <Tabs
            items={[
              {
                value: 'overview',
                label: 'Overview',
                content: (
                  <p>
                    Tokens are the single source of truth. Components consume
                    semantic aliases, never raw hex values.
                  </p>
                ),
              },
              {
                value: 'tokens',
                label: 'Tokens',
                content: (
                  <p>
                    63 documented tokens across color, type, space, radii,
                    shadow, and motion.
                  </p>
                ),
              },
              {
                value: 'props',
                label: 'Props',
                content: (
                  <p>
                    Tabs accepts a single <code>items</code> array and works
                    controlled or uncontrolled.
                  </p>
                ),
              },
            ]}
          />
        </Example>
      </section>

      <section id="disabled" className="section">
        <div className="sectionHead">
          <span className="kicker">02 · Disabled</span>
          <h2 className="sectionTitle">Skipped by the keyboard</h2>
        </div>

        <Example layout="stretch" code={disabledCode}>
          <Tabs
            defaultValue="installed"
            items={[
              {
                value: 'installed',
                label: 'Installed',
                content: <p>Everything is up to date.</p>,
              },
              {
                value: 'updates',
                label: 'Updates',
                content: <p>Two components have new versions.</p>,
              },
              { value: 'billing', label: 'Billing', disabled: true, content: null },
            ]}
          />
        </Example>
      </section>

      <section id="props" className="section">
        <div className="sectionHead">
          <span className="kicker">03 · Props</span>
          <h2 className="sectionTitle">API</h2>
        </div>
        <PropsTable rows={props} caption="Tabs" />
      </section>

      <section id="accessibility" className="section">
        <div className="sectionHead">
          <span className="kicker">04 · Accessibility</span>
          <h2 className="sectionTitle">What is guaranteed</h2>
        </div>
        <div className="prose">
          <ul>
            <li>
              <code>role=&quot;tablist&quot;</code>,{' '}
              <code>role=&quot;tab&quot;</code>, and{' '}
              <code>role=&quot;tabpanel&quot;</code> are wired with{' '}
              <code>aria-selected</code>, <code>aria-controls</code>, and{' '}
              <code>aria-labelledby</code>.
            </li>
            <li>
              Roving tab index: only the selected tab is in the tab order, and
              arrow keys move selection with focus (automatic activation).
            </li>
            <li>
              Home and End jump to the first and last enabled tab; disabled tabs
              are skipped.
            </li>
            <li>
              Panels are focusable and hidden panels are removed with the{' '}
              <code>hidden</code> attribute.
            </li>
          </ul>
        </div>
      </section>
    </DocPage>
  )
}
