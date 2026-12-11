import { useState } from 'react'
import Badge from '../../components/Badge/Badge'
import DocPage from '../../components/docs/DocPage'
import Example from '../../components/docs/Example'
import PropsTable from '../../components/docs/PropsTable'
import Select from '../../components/Select/Select'

const roleOptions = [
  { value: 'designer', label: 'Product designer' },
  { value: 'engineer', label: 'Frontend engineer' },
  { value: 'pm', label: 'Product manager' },
]

const variantsCode = `<Select
  label="Team role"
  options={['Designer', 'Engineer', 'PM']}
  placeholder="Choose a role"
/>

<Select
  label="Environment"
  variant="filled"
  defaultValue="Production"
  options={['Development', 'Staging', 'Production']}
/>`

const sizesCode = `<Select label="Small" size="sm" options={roles} />
<Select label="Medium" size="md" options={roles} />
<Select label="Large" size="lg" options={roles} />`

const statesCode = `<Select
  label="Region"
  options={['Pakistan (PK)']}
  error="Region is required before publishing."
/>

<Select label="Team" options={['Core']} disabled />`

const props = [
  { name: 'label', type: 'string', description: 'Visible label linked to the select.' },
  { name: 'options', type: 'Array<string | { value, label, disabled }>', default: '[]', description: 'Options as plain strings or objects.' },
  { name: 'placeholder', type: 'string', default: "'Select an option'", description: 'Disabled first option; pass an empty string to omit it.' },
  { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Control height and padding.' },
  { name: 'variant', type: "'outline' | 'filled'", default: "'outline'", description: 'Surface treatment of the field.' },
  { name: 'error', type: 'boolean | string', default: 'false', description: 'Marks the field invalid. A string renders as the message.' },
  { name: 'errorMessage', type: 'string', default: "''", description: 'Fallback message when error is a boolean.' },
  { name: 'helperText', type: 'string', default: "''", description: 'Hint shown when there is no error.' },
  { name: 'disabled', type: 'boolean', default: 'false', description: 'Disables the control.' },
  { name: 'id', type: 'string', description: 'Optional id; generated with useId when omitted.' },
  { name: 'className', type: 'string', default: "''", description: 'Extra classes for the select element.' },
  { name: '...rest', type: 'SelectHTMLAttributes', description: 'Forwarded to the underlying <select>.' },
]

export default function SelectPage() {
  const [size, setSize] = useState('md')
  const [variant, setVariant] = useState('outline')
  const [hasError, setHasError] = useState(false)
  const [disabled, setDisabled] = useState(false)

  return (
    <DocPage
      eyebrow="Components / Select"
      title="Select"
      description="A native dropdown with custom chrome. The platform keeps the popup, keyboard model, and mobile picker; the system styles the field."
      meta={
        <>
          <Badge variant="success" dot>
            Stable
          </Badge>
          <Badge>Native select</Badge>
          <Badge>Custom chevron</Badge>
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
          <h2 className="sectionTitle">Same surfaces as Input</h2>
        </div>

        <Example layout="stretch" code={variantsCode}>
          <Select
            label="Team role"
            options={['Designer', 'Engineer', 'PM']}
            placeholder="Choose a role"
          />
          <Select
            label="Environment"
            variant="filled"
            defaultValue="Production"
            options={['Development', 'Staging', 'Production']}
          />
        </Example>
      </section>

      <section id="sizes" className="section">
        <div className="sectionHead">
          <span className="kicker">02 · Sizes</span>
          <h2 className="sectionTitle">Three aligned heights</h2>
        </div>

        <Example layout="stretch" code={sizesCode}>
          <Select label="Small" size="sm" options={roleOptions} />
          <Select label="Medium" size="md" options={roleOptions} />
          <Select label="Large" size="lg" options={roleOptions} />
        </Example>
      </section>

      <section id="states" className="section">
        <div className="sectionHead">
          <span className="kicker">03 · States</span>
          <h2 className="sectionTitle">Error and disabled</h2>
        </div>

        <Example layout="stretch" code={statesCode}>
          <Select
            label="Region"
            options={['Pakistan (PK)']}
            error="Region is required before publishing."
          />
          <Select label="Team" options={['Core']} disabled />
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
              <Select
                label="Team role"
                options={roleOptions}
                placeholder="Choose a role"
                size={size}
                variant={variant}
                disabled={disabled}
                helperText="Determines default permissions."
                error={hasError ? 'Choose a role to continue.' : false}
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

        <PropsTable rows={props} caption="Select" />
      </section>

      <section id="accessibility" className="section">
        <div className="sectionHead">
          <span className="kicker">06 · Accessibility</span>
          <h2 className="sectionTitle">What is guaranteed</h2>
        </div>

        <div className="prose">
          <ul>
            <li>
              Uses a native <code>&lt;select&gt;</code>: the browser owns the
              popup, type-ahead, and mobile picker.
            </li>
            <li>
              The label is linked; errors are announced and connected with{' '}
              <code>aria-describedby</code>.
            </li>
            <li>
              The custom chevron is decorative (<code>aria-hidden</code>) and
              never intercepts pointer events.
            </li>
            <li>
              Placeholder options are disabled, so an empty value cannot be
              submitted as if it were a real choice.
            </li>
          </ul>
        </div>
      </section>
    </DocPage>
  )
}
