import Badge from '../../components/Badge/Badge'
import DocPage from '../../components/docs/DocPage'
import Example from '../../components/docs/Example'
import PropsTable from '../../components/docs/PropsTable'
import Switch from '../../components/Switch/Switch'

const basicCode = `<Switch label="Auto-publish releases" defaultChecked />
<Switch label="Email notifications" />
<Switch label="Beta features" disabled />`

const describeCode = `<Switch
  label="Compact density"
  description="Fits more rows per screen. Applies instantly."
  defaultChecked
/>`

const props = [
  { name: 'label', type: 'ReactNode', required: true, description: 'Visible label for the switch.' },
  { name: 'description', type: 'ReactNode', description: 'Secondary hint linked with aria-describedby.' },
  { name: 'disabled', type: 'boolean', default: 'false', description: 'Disables and dims the control.' },
  { name: 'id', type: 'string', description: 'Optional id; generated with useId when omitted.' },
  { name: 'className', type: 'string', default: "''", description: 'Extra classes on the row.' },
  { name: '...rest', type: 'InputHTMLAttributes', description: 'Forwarded to the underlying checkbox input (role="switch").' },
]

export default function SwitchPage() {
  return (
    <DocPage
      eyebrow="Components / Switch"
      title="Switch"
      description="An instant on/off setting. The change applies immediately - if the user has to press Save, use a checkbox instead."
      meta={
        <>
          <Badge variant="success" dot>
            Stable
          </Badge>
          <Badge>role=&quot;switch&quot;</Badge>
          <Badge>Native input</Badge>
        </>
      }
      toc={[
        { id: 'basic', label: 'Basic' },
        { id: 'description', label: 'With description' },
        { id: 'props', label: 'Props' },
        { id: 'accessibility', label: 'Accessibility' },
      ]}
    >
      <section id="basic" className="section">
        <div className="sectionHead">
          <span className="kicker">01 · Basic</span>
          <h2 className="sectionTitle">On, off, disabled</h2>
        </div>
        <Example layout="stretch" code={basicCode}>
          <Switch label="Auto-publish releases" defaultChecked />
          <Switch label="Email notifications" />
          <Switch label="Beta features" disabled />
        </Example>
      </section>

      <section id="description" className="section">
        <div className="sectionHead">
          <span className="kicker">02 · Description</span>
          <h2 className="sectionTitle">Explain the consequence</h2>
        </div>
        <Example layout="stretch" code={describeCode}>
          <Switch
            label="Compact density"
            description="Fits more rows per screen. Applies instantly."
            defaultChecked
          />
        </Example>
      </section>

      <section id="props" className="section">
        <div className="sectionHead">
          <span className="kicker">03 · Props</span>
          <h2 className="sectionTitle">API</h2>
        </div>
        <PropsTable rows={props} caption="Switch" />
      </section>

      <section id="accessibility" className="section">
        <div className="sectionHead">
          <span className="kicker">04 · Accessibility</span>
          <h2 className="sectionTitle">What is guaranteed</h2>
        </div>
        <div className="prose">
          <ul>
            <li>
              The underlying input is a native checkbox exposed as{' '}
              <code>role=&quot;switch&quot;</code> with an on/off state.
            </li>
            <li>
              Space toggles it; the visible label is clickable and programmatically
              associated.
            </li>
            <li>
              The knob and track are decorative; the state comes from the input,
              not the color of the track.
            </li>
            <li>
              Focus is drawn on the track with a visible ring, never removed.
            </li>
          </ul>
        </div>
      </section>
    </DocPage>
  )
}
