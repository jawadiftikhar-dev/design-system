import { useState } from 'react'
import Badge from '../../components/Badge/Badge'
import Button from '../../components/Button/Button'
import DocPage from '../../components/docs/DocPage'
import Example from '../../components/docs/Example'
import PropsTable from '../../components/docs/PropsTable'

const variantsCode = `<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="ghost">Ghost</Button>`

const sizesCode = `<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>`

const statesCode = `<Button disabled>Disabled</Button>
<Button error>Error</Button>
<Button loading>Saving</Button>`

const props = [
  { name: 'variant', type: "'primary' | 'secondary' | 'ghost'", default: "'primary'", description: 'Visual emphasis of the action.' },
  { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Control height and horizontal padding.' },
  { name: 'error', type: 'boolean', default: 'false', description: 'Applies destructive styling and aria-invalid.' },
  { name: 'loading', type: 'boolean', default: 'false', description: 'Shows a spinner, disables the button, and sets aria-busy.' },
  { name: 'disabled', type: 'boolean', default: 'false', description: 'Removes the button from the tab order.' },
  { name: 'type', type: "'button' | 'submit' | 'reset'", default: "'button'", description: 'Native button type; defaults to button to avoid accidental submits.' },
  { name: 'className', type: 'string', default: "''", description: 'Extra classes merged after the component classes.' },
  { name: '...rest', type: 'ButtonHTMLAttributes', description: 'Forwarded to the underlying <button> element.' },
]

export default function ButtonPage() {
  const [variant, setVariant] = useState('primary')
  const [size, setSize] = useState('md')
  const [disabled, setDisabled] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)

  return (
    <DocPage
      eyebrow="Components / Button"
      title="Button"
      description="The action primitive. One element, three emphases, three sizes, and explicit loading, disabled, and destructive states."
      meta={
        <>
          <Badge variant="success" dot>
            Stable
          </Badge>
          <Badge>Native button</Badge>
          <Badge>Focus ring</Badge>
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
          <h2 className="sectionTitle">Three levels of emphasis</h2>
          <p className="sectionDesc">
            Primary for the one action that matters. Secondary for alternates.
            Ghost for tertiary actions inside dense surfaces.
          </p>
        </div>

        <Example code={variantsCode} filename="Button examples">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
        </Example>
      </section>

      <section id="sizes" className="section">
        <div className="sectionHead">
          <span className="kicker">02 · Sizes</span>
          <h2 className="sectionTitle">Matching control heights</h2>
          <p className="sectionDesc">
            The same three steps as Input and Select, so form rows align.
          </p>
        </div>

        <Example code={sizesCode}>
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </Example>
      </section>

      <section id="states" className="section">
        <div className="sectionHead">
          <span className="kicker">03 · States</span>
          <h2 className="sectionTitle">Explicit, not implied</h2>
          <p className="sectionDesc">
            Loading disables the button and announces busy. Error is for
            destructive actions - not for a failed validation message.
          </p>
        </div>

        <Example code={statesCode}>
          <Button disabled>Disabled</Button>
          <Button error>Delete draft</Button>
          <Button loading>Saving</Button>
        </Example>
      </section>

      <section id="playground" className="section">
        <div className="sectionHead">
          <span className="kicker">04 · Playground</span>
          <h2 className="sectionTitle">Try the states</h2>
        </div>

        <div className="playground">
          <div className="playgroundPreview">
            <Button
              variant={variant}
              size={size}
              disabled={disabled}
              loading={loading}
              error={error}
            >
              Playground
            </Button>
          </div>

          <div className="playgroundControls">
            <label className="control">
              Variant
              <select
                value={variant}
                onChange={(event) => setVariant(event.target.value)}
              >
                <option value="primary">primary</option>
                <option value="secondary">secondary</option>
                <option value="ghost">ghost</option>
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
                checked={disabled}
                onChange={(event) => setDisabled(event.target.checked)}
              />
              Disabled
            </label>

            <label className="control controlCheckbox">
              <input
                type="checkbox"
                checked={loading}
                onChange={(event) => setLoading(event.target.checked)}
              />
              Loading
            </label>

            <label className="control controlCheckbox">
              <input
                type="checkbox"
                checked={error}
                onChange={(event) => setError(event.target.checked)}
              />
              Error
            </label>
          </div>
        </div>
      </section>

      <section id="props" className="section">
        <div className="sectionHead">
          <span className="kicker">05 · Props</span>
          <h2 className="sectionTitle">API</h2>
        </div>

        <PropsTable rows={props} caption="Button" />
      </section>

      <section id="accessibility" className="section">
        <div className="sectionHead">
          <span className="kicker">06 · Accessibility</span>
          <h2 className="sectionTitle">What is guaranteed</h2>
        </div>

        <div className="prose">
          <ul>
            <li>
              Renders a native <code>&lt;button&gt;</code>, so Enter and Space
              activation, form association, and screen-reader semantics come for
              free.
            </li>
            <li>
              <code>type=&quot;button&quot;</code> is the default to prevent
              accidental form submission.
            </li>
            <li>
              A visible focus ring is drawn with <code>:focus-visible</code> -
              never removed.
            </li>
            <li>
              <code>aria-invalid</code> is set only in the error state;{' '}
              <code>aria-busy</code> is set while loading.
            </li>
            <li>
              <strong>Icon-only buttons must pass an accessible name</strong> via{' '}
              <code>aria-label</code>. There is no icon-only variant here - add
              the label yourself when you put an icon inside.
            </li>
            <li>
              Disabled buttons are removed from the tab order by the browser. If
              you need a focusable explanation, keep the button enabled and
              explain on press instead.
            </li>
          </ul>
        </div>
      </section>
    </DocPage>
  )
}
