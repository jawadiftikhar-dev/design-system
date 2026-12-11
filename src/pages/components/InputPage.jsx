import { useState } from 'react'
import Badge from '../../components/Badge/Badge'
import DocPage from '../../components/docs/DocPage'
import Example from '../../components/docs/Example'
import Input from '../../components/Input/Input'
import PropsTable from '../../components/docs/PropsTable'

const variantsCode = `<Input label="Project name" placeholder="Design System" helperText="Visible to your team." />
<Input label="Workspace slug" variant="filled" placeholder="design-system" />`

const sizesCode = `<Input label="Small" size="sm" placeholder="36px" />
<Input label="Medium" size="md" placeholder="44px" />
<Input label="Large" size="lg" placeholder="52px" />`

const statesCode = `<Input
  label="Email address"
  type="email"
  defaultValue="not-an-email"
  error="Enter a valid email address."
/>

<Input label="API key" defaultValue="ds_live_…" disabled />`

const props = [
  { name: 'label', type: 'string', description: 'Visible label, wired to the input with htmlFor/useId.' },
  { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Control height and padding.' },
  { name: 'variant', type: "'outline' | 'filled'", default: "'outline'", description: 'Surface treatment of the field.' },
  { name: 'error', type: 'boolean | string', default: 'false', description: 'Marks the field invalid. A string renders as the error message.' },
  { name: 'errorMessage', type: 'string', default: "''", description: 'Fallback message when error is a boolean.' },
  { name: 'helperText', type: 'string', default: "''", description: 'Hint shown when there is no error.' },
  { name: 'disabled', type: 'boolean', default: 'false', description: 'Disables the field and dims it.' },
  { name: 'id', type: 'string', description: 'Optional id; generated with useId when omitted.' },
  { name: 'className', type: 'string', default: "''", description: 'Extra classes for the input element.' },
  { name: '...rest', type: 'InputHTMLAttributes', description: 'Forwarded to the underlying <input>.' },
]

export default function InputPage() {
  const [size, setSize] = useState('md')
  const [variant, setVariant] = useState('outline')
  const [hasError, setHasError] = useState(false)
  const [disabled, setDisabled] = useState(false)

  return (
    <DocPage
      eyebrow="Components / Input"
      title="Input"
      description="A single-line text field with a real label, a helper or error message, two surfaces, and three sizes that line up with Button."
      meta={
        <>
          <Badge variant="success" dot>
            Stable
          </Badge>
          <Badge>Label included</Badge>
          <Badge>useId</Badge>
        </>
      }
      toc={[
        { id: 'variants', label: 'Variants' },
        { id: 'sizes', label: 'Sizes' },
        { id: 'states', label: 'States' },
        { id: 'playground', label: 'Playground' },
        { id: 'props', label: 'Props' },
        { id: 'accessibility', label: 'Accessibility' },
      ]}
    >
      <section id="variants" className="section">
        <div className="sectionHead">
          <span className="kicker">01 · Variants</span>
          <h2 className="sectionTitle">Outline and filled</h2>
          <p className="sectionDesc">
            Outline is the default on paper surfaces. Filled is for dense
            toolbars and settings panels.
          </p>
        </div>

        <Example layout="stretch" code={variantsCode}>
          <Input
            label="Project name"
            placeholder="Design System"
            helperText="Visible to your team."
          />
          <Input
            label="Workspace slug"
            variant="filled"
            placeholder="design-system"
          />
        </Example>
      </section>

      <section id="sizes" className="section">
        <div className="sectionHead">
          <span className="kicker">02 · Sizes</span>
          <h2 className="sectionTitle">Three aligned heights</h2>
        </div>

        <Example layout="stretch" code={sizesCode}>
          <Input label="Small" size="sm" placeholder="36px" />
          <Input label="Medium" size="md" placeholder="44px" />
          <Input label="Large" size="lg" placeholder="52px" />
        </Example>
      </section>

      <section id="states" className="section">
        <div className="sectionHead">
          <span className="kicker">03 · States</span>
          <h2 className="sectionTitle">Errors replace hints</h2>
          <p className="sectionDesc">
            When a field is invalid the helper text is replaced by the error,
            and both are wired through <code>aria-describedby</code>.
          </p>
        </div>

        <Example layout="stretch" code={statesCode}>
          <Input
            label="Email address"
            type="email"
            defaultValue="not-an-email"
            error="Enter a valid email address."
          />
          <Input label="API key" defaultValue="ds_live_…" disabled />
        </Example>
      </section>

      <section id="playground" className="section">
        <div className="sectionHead">
          <span className="kicker">04 · Playground</span>
          <h2 className="sectionTitle">Try the states</h2>
        </div>

        <div className="playground">
          <div className="playgroundPreview">
            <div style={{ width: 'min(340px, 100%)' }}>
              <Input
                label="Work email"
                type="email"
                placeholder="name@studio.dev"
                size={size}
                variant={variant}
                disabled={disabled}
                error={hasError ? 'Enter a valid email address.' : false}
                helperText="We never share your email."
              />
            </div>
          </div>

          <div className="playgroundControls">
            <label className="control">
              Variant
              <select
                value={variant}
                onChange={(event) => setVariant(event.target.value)}
              >
                <option value="outline">outline</option>
                <option value="filled">filled</option>
              </select>
            </label>

            <label className="control">
              Size
              <select
                value={size}
                onChange={(event) => setSize(event.target.value)}
              >
                <option value="sm">sm</option>
                <option value="md">md</option>
                <option value="lg">lg</option>
              </select>
            </label>

            <label className="control controlCheckbox">
              <input
                type="checkbox"
                checked={hasError}
                onChange={(event) => setHasError(event.target.checked)}
              />
              Error
            </label>

            <label className="control controlCheckbox">
              <input
                type="checkbox"
                checked={disabled}
                onChange={(event) => setDisabled(event.target.checked)}
              />
              Disabled
            </label>
          </div>
        </div>
      </section>

      <section id="props" className="section">
        <div className="sectionHead">
          <span className="kicker">05 · Props</span>
          <h2 className="sectionTitle">API</h2>
        </div>

        <PropsTable rows={props} caption="Input" />
      </section>

      <section id="accessibility" className="section">
        <div className="sectionHead">
          <span className="kicker">06 · Accessibility</span>
          <h2 className="sectionTitle">What is guaranteed</h2>
        </div>

        <div className="prose">
          <ul>
            <li>
              The label is a real <code>&lt;label&gt;</code> linked to the input.
              A placeholder is never used as a label.
            </li>
            <li>
              <code>aria-invalid</code> marks invalid fields, and the error text
              is announced with <code>role=&quot;alert&quot;</code>.
            </li>
            <li>
              Helper and error text are connected with{' '}
              <code>aria-describedby</code>; only one is present at a time.
            </li>
            <li>
              IDs come from <code>useId</code>, so multiple fields on one page
              never collide.
            </li>
            <li>
              Disabled fields are dimmed and removed from interaction; the
              border keeps a distinguishable state in both themes.
            </li>
          </ul>
        </div>
      </section>
    </DocPage>
  )
}
