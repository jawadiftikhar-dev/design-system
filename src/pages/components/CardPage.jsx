import Badge from '../../components/Badge/Badge'
import Button from '../../components/Button/Button'
import Card from '../../components/Card/Card'
import DocPage from '../../components/docs/DocPage'
import Example from '../../components/docs/Example'
import PropsTable from '../../components/docs/PropsTable'

const variantsCode = `<Card title="Default" variant="default">
  A flat surface with a hairline border.
</Card>

<Card title="Elevated" variant="elevated">
  Lifted above the page for emphasis.
</Card>

<Card title="Outlined" variant="outlined">
  A stronger border, no shadow.
</Card>`

const slotsCode = `<Card
  title="Release 2.0"
  subtitle="Documentation rebuild"
  actions={<Button size="sm">Open changelog</Button>}
>
  Header, body, and footer slots compose without extra wrappers.
</Card>`

const props = [
  { name: 'title', type: 'ReactNode', description: 'Convenience header title.' },
  { name: 'subtitle', type: 'ReactNode', description: 'Secondary line under the title.' },
  { name: 'header', type: 'ReactNode', description: 'Full header slot; wins over title/subtitle.' },
  { name: 'body', type: 'ReactNode', description: 'Body slot; falls back to children.' },
  { name: 'children', type: 'ReactNode', description: 'Default body content.' },
  { name: 'footer', type: 'ReactNode', description: 'Footer slot; wins over actions.' },
  { name: 'actions', type: 'ReactNode', description: 'Alias for footer, usually buttons.' },
  { name: 'variant', type: "'default' | 'elevated' | 'outlined'", default: "'default'", description: 'Surface treatment.' },
  { name: 'interactive', type: 'boolean', default: 'false', description: 'Adds hover lift and brand border.' },
  { name: 'className', type: 'string', default: "''", description: 'Extra classes on the root article.' },
  { name: '...rest', type: 'HTMLAttributes', description: 'Forwarded to the root <article>.' },
]

export default function CardPage() {
  return (
    <DocPage
      eyebrow="Components / Card"
      title="Card"
      description="A layout container with optional header, body, and footer slots. It groups related content and actions without imposing a visual hierarchy of its own."
      meta={
        <>
          <Badge variant="success" dot>
            Stable
          </Badge>
          <Badge>Slot-based</Badge>
          <Badge>3 variants</Badge>
        </>
      }
      toc={[
        { id: 'variants', label: 'Variants' },
        { id: 'slots', label: 'Slots' },
        { id: 'props', label: 'Props' },
        { id: 'accessibility', label: 'Accessibility' },
      ]}
    >
      <section id="variants" className="section">
        <div className="sectionHead">
          <span className="kicker">01 · Variants</span>
          <h2 className="sectionTitle">Three surfaces</h2>
          <p className="sectionDesc">
            Default for most content. Elevated for things that float above the
            flow. Outlined when the page already has enough depth.
          </p>
        </div>

        <Example layout="stretch" code={variantsCode}>
          <div className="grid3">
            <Card title="Default" variant="default">
              A flat surface with a hairline border.
            </Card>
            <Card title="Elevated" variant="elevated">
              Lifted above the page for emphasis.
            </Card>
            <Card title="Outlined" variant="outlined">
              A stronger border, no shadow.
            </Card>
          </div>
        </Example>
      </section>

      <section id="slots" className="section">
        <div className="sectionHead">
          <span className="kicker">02 · Slots</span>
          <h2 className="sectionTitle">Header, body, footer</h2>
          <p className="sectionDesc">
            Slots are optional and omitted entirely when empty - no dead
            whitespace.
          </p>
        </div>

        <Example layout="stretch" code={slotsCode}>
          <Card
            title="Release 2.0"
            subtitle="Documentation rebuild"
            actions={<Button size="sm">Open changelog</Button>}
          >
            Header, body, and footer slots compose without extra wrappers.
          </Card>

          <Card
            variant="outlined"
            header={<span className="mono">CUSTOM HEADER SLOT</span>}
            body="Use the header slot when the default title/subtitle stack is not enough."
            footer={<Badge variant="brand">Composable</Badge>}
          />
        </Example>
      </section>

      <section id="props" className="section">
        <div className="sectionHead">
          <span className="kicker">03 · Props</span>
          <h2 className="sectionTitle">API</h2>
        </div>

        <PropsTable rows={props} caption="Card" />
      </section>

      <section id="accessibility" className="section">
        <div className="sectionHead">
          <span className="kicker">04 · Accessibility</span>
          <h2 className="sectionTitle">What is guaranteed</h2>
        </div>

        <div className="prose">
          <ul>
            <li>
              The root is a semantic <code>&lt;article&gt;</code> with{' '}
              <code>header</code> and <code>footer</code> landmarks where those
              slots are present.
            </li>
            <li>
              Titles render as <code>h3</code> - place cards under a proper page
              heading so the outline stays logical.
            </li>
            <li>
              <strong>Do not nest interactive elements.</strong> A card is a
              container, not a link. If the whole card must be clickable, use a
              real link or button inside the card and style it to fill the
              surface.
            </li>
            <li>
              The interactive variant only changes visuals on hover; it adds no
              keyboard behavior of its own.
            </li>
          </ul>
        </div>
      </section>
    </DocPage>
  )
}
