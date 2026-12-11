import Badge from '../../components/Badge/Badge'
import Button from '../../components/Button/Button'
import DocPage from '../../components/docs/DocPage'
import Example from '../../components/docs/Example'
import PropsTable from '../../components/docs/PropsTable'
import Tooltip from '../../components/Tooltip/Tooltip'

const basicCode = `<Tooltip label="Copy to clipboard">
  <Button size="sm">Copy</Button>
</Tooltip>`

const placementCode = `<Tooltip label="Above" placement="top"><Button size="sm">Top</Button></Tooltip>
<Tooltip label="Below" placement="bottom"><Button size="sm">Bottom</Button></Tooltip>
<Tooltip label="Left" placement="left"><Button size="sm">Left</Button></Tooltip>
<Tooltip label="Right" placement="right"><Button size="sm">Right</Button></Tooltip>`

const props = [
  { name: 'label', type: 'ReactNode', required: true, description: 'Short tooltip text.' },
  { name: 'children', type: 'ReactElement', required: true, description: 'The trigger; must be focusable for keyboard access.' },
  { name: 'placement', type: "'top' | 'bottom' | 'left' | 'right'", default: "'top'", description: 'Preferred position around the trigger.' },
]

export default function TooltipPage() {
  return (
    <DocPage
      eyebrow="Components / Tooltip"
      title="Tooltip"
      description="A short hint attached to a control, shown on hover and keyboard focus. It supplements a visible label - it never replaces one."
      meta={
        <>
          <Badge variant="success" dot>
            Stable
          </Badge>
          <Badge>Hover + focus</Badge>
          <Badge>Escape to dismiss</Badge>
        </>
      }
      toc={[
        { id: 'basic', label: 'Basic' },
        { id: 'placement', label: 'Placement' },
        { id: 'props', label: 'Props' },
        { id: 'accessibility', label: 'Accessibility' },
      ]}
    >
      <section id="basic" className="section">
        <div className="sectionHead">
          <span className="kicker">01 · Basic</span>
          <h2 className="sectionTitle">Hover or focus</h2>
        </div>
        <Example code={basicCode}>
          <Tooltip label="Copy to clipboard">
            <Button size="sm">Copy</Button>
          </Tooltip>
          <Tooltip label="Runs instantly, no confirm">
            <Button size="sm" variant="secondary">
              Delete
            </Button>
          </Tooltip>
        </Example>
      </section>

      <section id="placement" className="section">
        <div className="sectionHead">
          <span className="kicker">02 · Placement</span>
          <h2 className="sectionTitle">Four sides</h2>
          <p className="sectionDesc">
            Placement is a preference; in a tight container the tooltip can
            overflow. Keep labels short.
          </p>
        </div>
        <Example code={placementCode}>
          <Tooltip label="Above" placement="top">
            <Button size="sm">Top</Button>
          </Tooltip>
          <Tooltip label="Below" placement="bottom">
            <Button size="sm">Bottom</Button>
          </Tooltip>
          <Tooltip label="Left" placement="left">
            <Button size="sm">Left</Button>
          </Tooltip>
          <Tooltip label="Right" placement="right">
            <Button size="sm">Right</Button>
          </Tooltip>
        </Example>
      </section>

      <section id="props" className="section">
        <div className="sectionHead">
          <span className="kicker">03 · Props</span>
          <h2 className="sectionTitle">API</h2>
        </div>
        <PropsTable rows={props} caption="Tooltip" />
      </section>

      <section id="accessibility" className="section">
        <div className="sectionHead">
          <span className="kicker">04 · Accessibility</span>
          <h2 className="sectionTitle">What is guaranteed</h2>
        </div>
        <div className="prose">
          <ul>
            <li>
              Appears on both hover <strong>and</strong> keyboard focus, with{' '}
              <code>role=&quot;tooltip&quot;</code> linked via{' '}
              <code>aria-describedby</code>.
            </li>
            <li>
              Escape dismisses it without moving focus (WCAG 1.4.13).
            </li>
            <li>
              The trigger must be focusable - wrap a button or link, never a bare
              div.
            </li>
            <li>
              Content is supplementary: never put essential instructions or the
              only copy of an error inside a tooltip.
            </li>
            <li>
              It does not trap focus and disappears on blur or mouse leave.
            </li>
          </ul>
        </div>
      </section>
    </DocPage>
  )
}
