import { Link } from 'react-router-dom'
import Badge from '../../components/Badge/Badge'
import DocPage from '../../components/docs/DocPage'
import Kbd from '../../components/Kbd/Kbd'
import { primitives } from '../../data/components'

const previews = {
  Alert: (
    <span className="miniAlert">
      <span className="miniAlertDot" />
      Draft saved locally.
    </span>
  ),
  Badge: (
    <>
      <Badge variant="success" dot>
        Stable
      </Badge>
      <Badge variant="brand">Beta</Badge>
    </>
  ),
  Button: (
    <>
      <span className="miniButton">Primary</span>
      <span className="miniButtonGhost">Ghost</span>
    </>
  ),
  Card: (
    <span className="miniCard">
      <span className="miniCardTitle" />
      <span className="miniCardLine" />
      <span className="miniCardLineShort" />
    </span>
  ),
  Checkbox: (
    <>
      <span className="miniCheckbox">
        <span className="miniCheckboxBox">✓</span>
        Remember me
      </span>
    </>
  ),
  Input: (
    <span className="miniField">
      <span className="miniLabel">Email</span>
      <span className="miniInput">name@studio.dev</span>
    </span>
  ),
  Kbd: (
    <>
      <Kbd>Ctrl</Kbd>
      <Kbd>K</Kbd>
    </>
  ),
  Modal: (
    <span className="miniDialog">
      <span className="miniDialogTitle" />
      <span className="miniCardLine" />
      <span className="miniCardLineShort" />
      <span className="miniDialogActions">
        <span />
        <span />
      </span>
    </span>
  ),
  Select: (
    <span className="miniField">
      <span className="miniLabel">Role</span>
      <span className="miniInput">
        Product designer <span aria-hidden="true">▾</span>
      </span>
    </span>
  ),
  Switch: (
    <>
      <span className="miniSwitch" />
      <span style={{ fontSize: '10px', color: 'var(--text-secondary)' }}>On</span>
    </>
  ),
  Tabs: (
    <span className="miniTabs">
      <span className="miniTabActive">Overview</span>
      <span className="miniTab">Tokens</span>
      <span className="miniTab">Props</span>
    </span>
  ),
  Textarea: (
    <span className="miniTextarea">
      <span className="miniTextareaLine" />
      <span className="miniTextareaLine" />
      <span className="miniTextareaLineShort" />
    </span>
  ),
  'Theme toggle': (
    <span className="miniToggle">
      <span aria-hidden="true">◐</span> Dark mode
    </span>
  ),
  Toast: (
    <span className="miniToast">
      <span className="miniToastDot" />
      Changes saved successfully
    </span>
  ),
  Tooltip: <span className="miniTooltip">Copy to clipboard</span>,
}

export default function Components() {
  return (
    <DocPage
      eyebrow="Components"
      title={`${primitives.length} primitives, one language`}
      description="Every component consumes the same tokens, follows the same prop conventions, and documents the same things: variants, sizes, states, accessibility, and the props it actually accepts."
      meta={
        <>
          <Badge variant="brand">{primitives.length} primitives</Badge>
          <Badge>CSS Modules</Badge>
          <Badge variant="success" dot>
            Keyboard tested
          </Badge>
        </>
      }
    >
      <section className="section">
        <div
          className="componentGrid"
          style={{
            gridTemplateColumns:
              'repeat(auto-fit, minmax(min(100%, 230px), 1fr))',
          }}
        >
          {primitives.map((primitive) => (
            <Link
              key={primitive.name}
              to={primitive.path}
              className="componentCard"
            >
              <span className="componentPreview">
                {previews[primitive.name]}
              </span>
              <span className="componentBody">
                <span className="componentName">{primitive.name}</span>
                <span className="componentTag">{primitive.tag}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="sectionHead">
          <span className="kicker">Conventions</span>
          <h2 className="sectionTitle">What every component shares</h2>
        </div>
        <div className="prose">
          <ul>
            <li>
              <strong>Explicit props with defaults.</strong> Nothing is required
              beyond content; behavior is opted into.
            </li>
            <li>
              <strong>Native elements first.</strong> Buttons are{' '}
              <code>&lt;button&gt;</code>, selects are <code>&lt;select&gt;</code>,
              dialogs are portaled with <code>role=&quot;dialog&quot;</code>.
            </li>
            <li>
              <strong>State is exposed to assistive tech.</strong>{' '}
              <code>aria-invalid</code>, <code>aria-busy</code>,{' '}
              <code>aria-pressed</code>, and live regions are wired in.
            </li>
            <li>
              <strong>Theming is transparent.</strong> No component checks the
              theme; they consume semantic aliases that the theme redefines.
            </li>
          </ul>
        </div>
      </section>
    </DocPage>
  )
}
