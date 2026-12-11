import Badge from '../../components/Badge/Badge'
import DocPage from '../../components/docs/DocPage'
import Example from '../../components/docs/Example'
import PropsTable from '../../components/docs/PropsTable'
import Textarea from '../../components/Textarea/Textarea'

const variantsCode = `<Textarea label="Release notes" placeholder="What changed?" />
<Textarea label="Internal summary" variant="filled" rows={3} />`

const statesCode = `<Textarea
  label="Message"
  helperText="Markdown is supported."
  defaultValue="Shipping the search page."
/>

<Textarea
  label="Feedback"
  error="Tell us what happened before submitting."
/>

<Textarea label="Archived note" defaultValue="Read only." disabled />`

const props = [
  { name: 'label', type: 'string', description: 'Visible label linked to the field.' },
  { name: 'variant', type: "'outline' | 'filled'", default: "'outline'", description: 'Surface treatment.' },
  { name: 'rows', type: 'number', default: '4', description: 'Initial visible height in text rows.' },
  { name: 'error', type: 'boolean | string', default: 'false', description: 'Marks the field invalid; a string renders as the message.' },
  { name: 'errorMessage', type: 'string', default: "''", description: 'Fallback message when error is a boolean.' },
  { name: 'helperText', type: 'string', default: "''", description: 'Hint shown when there is no error.' },
  { name: 'disabled', type: 'boolean', default: 'false', description: 'Disables the field.' },
  { name: 'id', type: 'string', description: 'Optional id; generated with useId when omitted.' },
  { name: 'className', type: 'string', default: "''", description: 'Extra classes for the textarea element.' },
  { name: '...rest', type: 'TextareaHTMLAttributes', description: 'Forwarded to the underlying <textarea>.' },
]

export default function TextareaPage() {
  return (
    <DocPage
      eyebrow="Components / Textarea"
      title="Textarea"
      description="Multi-line text entry sharing the Input anatomy: label, helper or error message, two surfaces, and a resizable body."
      meta={
        <>
          <Badge variant="success" dot>
            Stable
          </Badge>
          <Badge>Resizable</Badge>
          <Badge>useId</Badge>
        </>
      }
      toc={[
        { id: 'variants', label: 'Variants' },
        { id: 'states', label: 'States' },
        { id: 'props', label: 'Props' },
        { id: 'accessibility', label: 'Accessibility' },
      ]}
    >
      <section id="variants" className="section">
        <div className="sectionHead">
          <span className="kicker">01 · Variants</span>
          <h2 className="sectionTitle">Outline and filled</h2>
        </div>
        <Example layout="stretch" code={variantsCode}>
          <Textarea label="Release notes" placeholder="What changed?" />
          <Textarea label="Internal summary" variant="filled" rows={3} />
        </Example>
      </section>

      <section id="states" className="section">
        <div className="sectionHead">
          <span className="kicker">02 · States</span>
          <h2 className="sectionTitle">Helper, error, disabled</h2>
          <p className="sectionDesc">
            Drag the bottom edge: resizing is enabled vertically and capped by
            the layout, not clipped.
          </p>
        </div>
        <Example layout="stretch" code={statesCode}>
          <Textarea
            label="Message"
            helperText="Markdown is supported."
            defaultValue="Shipping the search page."
          />
          <Textarea
            label="Feedback"
            error="Tell us what happened before submitting."
          />
          <Textarea label="Archived note" defaultValue="Read only." disabled />
        </Example>
      </section>

      <section id="props" className="section">
        <div className="sectionHead">
          <span className="kicker">03 · Props</span>
          <h2 className="sectionTitle">API</h2>
        </div>
        <PropsTable rows={props} caption="Textarea" />
      </section>

      <section id="accessibility" className="section">
        <div className="sectionHead">
          <span className="kicker">04 · Accessibility</span>
          <h2 className="sectionTitle">What is guaranteed</h2>
        </div>
        <div className="prose">
          <ul>
            <li>Native <code>&lt;textarea&gt;</code> semantics, with a linked label.</li>
            <li>
              Errors set <code>aria-invalid</code> and are announced with{' '}
              <code>role=&quot;alert&quot;</code>; helper and error are wired
              through <code>aria-describedby</code>.
            </li>
            <li>
              Vertical resize only - horizontal resizing cannot break the page
              grid.
            </li>
            <li>Disabled fields are dimmed and removed from interaction.</li>
          </ul>
        </div>
      </section>
    </DocPage>
  )
}
