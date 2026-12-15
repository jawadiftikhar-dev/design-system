import Badge from '../components/Badge/Badge'
import CodeBlock from '../components/docs/CodeBlock'
import DocPage from '../components/docs/DocPage'

const providerCode = `import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ThemeProvider from './context/ThemeProvider'
import ToastProvider from './context/ToastProvider'
import App from './App'
import './styles/tokens.css'
import './styles/base.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <ToastProvider>
        <App />
      </ToastProvider>
    </ThemeProvider>
  </StrictMode>
)`

const flashScript = `<script>
  ;(function () {
    try {
      var saved = localStorage.getItem('ds-theme')
      var theme = saved === 'light' || saved === 'dark'
        ? saved
        : window.matchMedia('(prefers-color-scheme: dark)').matches
          ? 'dark'
          : 'light'
      document.documentElement.setAttribute('data-theme', theme)
      document.documentElement.style.colorScheme = theme
    } catch (error) {
      document.documentElement.setAttribute('data-theme', 'light')
    }
  })()
</script>`

const usageCode = `import { Button, Input, Select } from './components'
import useToast from './context/useToast'

export default function Signup() {
  const { addToast } = useToast()

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        addToast({
          title: 'Saved',
          message: 'Workspace settings updated.',
          variant: 'success',
        })
      }}
    >
      <Input label="Work email" type="email" helperText="We never share it." />
      <Select label="Role" options={['Designer', 'Engineer', 'PM']} />
      <Button type="submit">Save changes</Button>
    </form>
  )
}`

const structure = `design-System/
├── public/                 # favicon, manifest, robots, sitemap, og image
├── src/
│   ├── components/
│   │   ├── Badge/ …        # each primitive: JSX + CSS module (+ test)
│   │   ├── Button/
│   │   ├── Card/
│   │   ├── docs/           # documentation shell only
│   │   ├── Input/
│   │   ├── Kbd/
│   │   ├── Modal/
│   │   ├── Select/
│   │   ├── ThemeToggle/
│   │   ├── Toast/
│   │   └── index.js        # public barrel
│   ├── context/            # ThemeProvider + ToastProvider
│   ├── data/               # navigation registry
│   ├── hooks/              # usePageMeta, useScrollSpy, useCopyToClipboard
│   ├── lib/                # contrast math + token helpers
│   ├── pages/              # one file per documented route
│   ├── styles/             # tokens.css, base.css, docs.css
│   └── main.jsx
├── tokens.json             # single source of truth for documented tokens
└── vite.config.js`

const scripts = [
  ['npm run dev', 'Start the Vite dev server with HMR.'],
  ['npm run build', 'Production build into dist/.'],
  ['npm run preview', 'Serve the production build locally.'],
  ['npm run lint', 'Lint src/ with oxlint.'],
  ['npm test', 'Run the Vitest suite once.'],
  ['npm run test:watch', 'Run Vitest in watch mode.'],
]

export default function GettingStarted() {
  return (
    <DocPage
      eyebrow="Start"
      title="Getting started"
      description="This repository is the system. Use it as a local source of truth, or copy the token layer and primitives into another React project."
      meta={
        <>
          <Badge variant="brand">React 19</Badge>
          <Badge>Vite 8</Badge>
          <Badge variant="success" dot>
            CSS Modules
          </Badge>
        </>
      }
      toc={[
        { id: 'install', label: 'Install' },
        { id: 'providers', label: 'Providers' },
        { id: 'theme', label: 'Theme setup' },
        { id: 'usage', label: 'First component' },
        { id: 'structure', label: 'Project structure' },
        { id: 'scripts', label: 'Scripts' },
        { id: 'conventions', label: 'Conventions' },
      ]}
    >
      <section id="install" className="section">
        <div className="sectionHead">
          <span className="kicker">01 · Install</span>
          <h2 className="sectionTitle">Run it locally</h2>
          <p className="sectionDesc">
            Clone the repository, install the dependencies, and start the docs
            site. Node 20 or newer is expected.
          </p>
        </div>

        <CodeBlock
          language="bash"
          filename="terminal"
          code={`git clone https://github.com/jawadiftikhar-dev/design-system-template.git
cd design-system
npm install
npm run dev`}
        />

        <div className="callout" style={{ marginTop: 'var(--space-5)' }}>
          <span>
            <strong>Using it in another project:</strong> copy{' '}
            <code>src/styles/tokens.css</code>, <code>src/styles/base.css</code>,{' '}
            <code>src/components</code>, and <code>src/context</code> into your
            app, then follow the provider setup below. There is no published npm
            package for this system.
          </span>
        </div>
      </section>

      <section id="providers" className="section">
        <div className="sectionHead">
          <span className="kicker">02 · Providers</span>
          <h2 className="sectionTitle">Wire the providers once</h2>
          <p className="sectionDesc">
            ThemeProvider owns light/dark state and persistence.
            ToastProvider owns the notification queue and renders the toast
            viewport.
          </p>
        </div>

        <CodeBlock code={providerCode} filename="src/main.jsx" />
      </section>

      <section id="theme" className="section">
        <div className="sectionHead">
          <span className="kicker">03 · Theme</span>
          <h2 className="sectionTitle">Avoid the flash of the wrong theme</h2>
          <p className="sectionDesc">
            ThemeProvider reads the theme already resolved on the{' '}
            <code>&lt;html&gt;</code> element. Add this inline script to the
            document head so saved preferences apply before first paint.
          </p>
        </div>

        <CodeBlock
          code={flashScript}
          language="jsx"
          filename="index.html · before the app script"
        />

        <div className="prose" style={{ marginTop: 'var(--space-5)' }}>
          <p>
            The storage key is <code>ds-theme</code>. It accepts{' '}
            <code>light</code> or <code>dark</code>; when nothing is stored, the
            provider follows the operating system preference and reacts to
            changes live. <code>ThemeToggle</code> is the prebuilt control.
          </p>
        </div>
      </section>

      <section id="usage" className="section">
        <div className="sectionHead">
          <span className="kicker">04 · Usage</span>
          <h2 className="sectionTitle">Your first component</h2>
        </div>

        <CodeBlock code={usageCode} filename="src/pages/Signup.jsx" />
      </section>

      <section id="structure" className="section">
        <div className="sectionHead">
          <span className="kicker">05 · Structure</span>
          <h2 className="sectionTitle">Where everything lives</h2>
        </div>

        <CodeBlock
          code={structure}
          language="bash"
          filename="repository layout"
        />
      </section>

      <section id="scripts" className="section">
        <div className="sectionHead">
          <span className="kicker">06 · Scripts</span>
          <h2 className="sectionTitle">Commands</h2>
        </div>

        <div className="panel" style={{ padding: 0 }}>
          <dl style={{ margin: 0 }}>
            {scripts.map(([command, description], index) => (
              <div
                key={command}
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'minmax(160px, 220px) 1fr',
                  gap: 'var(--space-4)',
                  padding: 'var(--space-4) var(--space-5)',
                  borderBottom:
                    index === scripts.length - 1
                      ? 'none'
                      : '1px solid var(--border-subtle)',
                  alignItems: 'baseline',
                }}
              >
                <dt>
                  <code>{command}</code>
                </dt>
                <dd style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)' }}>
                  {description}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="conventions" className="section">
        <div className="sectionHead">
          <span className="kicker">07 · Conventions</span>
          <h2 className="sectionTitle">Rules of the house</h2>
        </div>

        <div className="prose">
          <ul>
            <li>
              Components are function components with named, explicit props.
              Every prop has a sensible default.
            </li>
            <li>
              Styling is CSS Modules only. No utility framework, no runtime CSS
              engine, no inline style for values that tokens already name.
            </li>
            <li>
              Every interactive primitive is keyboard reachable, has a visible{' '}
              <code>:focus-visible</code> treatment, and exposes its state
              through ARIA.
            </li>
            <li>
              Token values are defined once in <code>tokens.json</code>, mapped
              in <code>tokens.css</code>, and verified by the token sync test.
            </li>
            <li>
              New components ship with a docs page, a props table, and at least
              one test when behavior is non-trivial.
            </li>
          </ul>
        </div>
      </section>
    </DocPage>
  )
}
