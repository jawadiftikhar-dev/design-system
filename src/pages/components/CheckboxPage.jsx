import Badge from '../../components/Badge/Badge'
import Checkbox from '../../components/Checkbox/Checkbox'
import DocPage from '../../components/docs/DocPage'
import Example from '../../components/docs/Example'
import PropsTable from '../../components/docs/PropsTable'

const basicCode = `<Checkbox label="Email me product updates" />
<Checkbox label="Email me release notes" defaultChecked />
<Checkbox label="Email me nothing" disabled />`

const describeCode = `<Checkbox
  label="Share anonymous usage data"
  description="Helps us prioritize components. No personal data is sent."
  defaultChecked
/>

<Checkbox
  label="Accept terms"
  error="You must accept the terms to continue."
/>`

const props = [
  { name: 'label', type: 'ReactNode', required: true, description: 'Visible label, wrapped in the associated <label>.' },
  { name: 'description', type: 'ReactNode', description: 'Secondary hint linked with aria-describedby.' },
  { name: 'error', type: 'boolean | string', default: 'false', description: 'Marks the control invalid; a string renders as the error message.' },
  { name: 'errorMessage', type: 'string', default: "''", description: 'Fallback message when error is a boolean.' },
  { name: 'disabled', type: 'boolean', default: 'false', description: 'Disables and dims the control.' },
  { name: 'id', type: 'string', description: 'Optional id; generated with useId when omitted.' },
  { name: 'className', type: 'string', default: "''", description: 'Extra classes on the field wrapper.' },
  { name: '...rest', type: 'InputHTMLAttributes', description: 'Forwarded to the underlying <input type="checkbox">.' },
]

export default function CheckboxPage() {
  return (
    <DocPage
      eyebrow="Components / Checkbox"
      title="Checkbox"
      description="A native checkbox with a custom mark. Use it for independent choices and consent - not for mutually exclusive options (use radio buttons) or instant settings (use Switch)."
      meta={
        <>
          <Badge variant="success" dot>
            Stable
          </Badge>
          <Badge>Native input</Badge>
          <Badge>Label included</Badge>
        </>
      }
      toc={[
        { id: 'basic', label: 'Basic' },
        { id: 'states', label: 'Description & error' },
        { id: 'props', label: 'Props' },
        { id: 'accessibility', label: 'Accessibility' },
      ]}
    >
      <section id="basic" className="section">
        <div className="sectionHead">
          <span className="kicker">01 · Basic</span>
          <h2 className="sectionTitle">Independent choices</h2>
        </div>
        <Example layout="stretch" code={basicCode}>
          <Checkbox label="Email me product updates" />
          <Checkbox label="Email me release notes" defaultChecked />
          <Checkbox label="Email me nothing" disabled />
        </Example>
      </section>

      <section id="states" className="section">
        <div className="sectionHead">
          <span className="kicker">02 · States</span>
          <h2 className="sectionTitle">Description and error</h2>
        </div>
        <Example layout="stretch" code={describeCode}>
          <Checkbox
            label="Share anonymous usage data"
            description="Helps us prioritize components. No personal data is sent."
            defaultChecked
          />
          <Checkbox
            label="Accept terms"
            error="You must accept the terms to continue."
          />
        </Example>
      </section>

      <section id="props" className="section">
        <div className="sectionHead">
          <span className="kicker">03 · Props</span>
          <h2 className="sectionTitle">API</h2>
        </div>
        <PropsTable rows={props} caption="Checkbox" />
      </section>

      <section id="accessibility" className="section">
        <div className="sectionHead">
          <span className="kicker">04 · Accessibility</span>
          <h2 className="sectionTitle">What is guaranteed</h2>
        </div>
        <div className="prose">
          <ul>
            <li>
              A native <code>&lt;input type=&quot;checkbox&quot;&gt;</code> keeps
              Space activation, form submission, and mixed-state support.
            </li>
            <li>
              The label is a real <code>&lt;label&gt;</code>; clicking the text
              toggles the box.
            </li>
            <li>
              Errors set <code>aria-invalid</code>, are linked with{' '}
              <code>aria-describedby</code>, and use{' '}
              <code>role=&quot;alert&quot;</code>.
            </li>
            <li>
              The custom mark is visual only; the native state is never hidden
              from assistive tech.
            </li>
          </ul>
        </div>
      </section>
    </DocPage>
  )
}
