import Badge from '../components/Badge/Badge'
import DocPage from '../components/docs/DocPage'

export default function Changelog() {
  return (
    <DocPage
      eyebrow="Guidance"
      title="Changelog"
      description="What changed, release by release. Semver applies to the component APIs; documentation-only changes ship alongside."
      meta={
        <>
          <Badge variant="brand">v2.0.0</Badge>
          <Badge>Keep a Changelog format</Badge>
        </>
      }
      toc={[
        { id: 'v21', label: '2.1.0 · Search, primitives & deployment' },
        { id: 'v2', label: '2.0.0 · Documentation rebuild' },
        { id: 'v1', label: '1.0.0 · Initial release' },
      ]}
    >
      <section id="v21" className="section">
        <div className="sectionHead">
          <span className="kicker">2.1.0 · December 11, 2026</span>
          <h2 className="sectionTitle">
            Search, six new primitives, and a public home{' '}
            <Badge variant="brand">Latest</Badge>
          </h2>
          <p className="sectionDesc">
            The system is now downloadable from GitHub and deployed on GitHub
            Pages, with a real search experience and a broader primitive set.
          </p>
        </div>

        <div className="prose">
          <ul>
            <li>
              <strong>Six new primitives.</strong> Alert, Checkbox, Switch, Tabs,
              Textarea, and Tooltip - each with a live documentation page, props
              table, and accessibility notes. Fifteen primitives total.
            </li>
            <li>
              <strong>Search rebuilt.</strong> A redesigned command palette
              (grouped results, match highlighting, ARIA combobox semantics) and
              a dedicated <code>/search</code> page with section filters,
              URL-addressable queries, counts, and empty states.
            </li>
            <li>
              <strong>Shell polish.</strong> The sidebar is now a fixed,
              independently scrolling rail; scrollbars are styled with tokens
              everywhere; the header gained a download action.
            </li>
            <li>
              <strong>Public repository.</strong> The project is published on
              GitHub with a Pages deployment workflow, SPA fallback, and a
              download link in the header and footer.
            </li>
            <li>
              <strong>Credits.</strong> Footer now credits Jawad Iftikhar with a
              link to jawadiftikhar.com; the README adds hiring and contact
              details.
            </li>
            <li>
              <strong>SEO retargeted.</strong> Titles and descriptions now speak
              to people searching for a free, downloadable React design system;
              SoftwareApplication JSON-LD, sitemap, and robots were updated.
            </li>
          </ul>
        </div>
      </section>
      <section id="v2" className="section">
        <div className="sectionHead">
          <span className="kicker">2.0.0 · December 11, 2026</span>
          <h2 className="sectionTitle">
            Documentation rebuild <Badge variant="brand">Latest</Badge>
          </h2>
          <p className="sectionDesc">
            The system grew from a single showcase page into a routed,
            searchable, documented product.
          </p>
        </div>

        <div className="prose">
          <ul>
            <li>
              <strong>Multi-page documentation.</strong> React Router shell with
              a persistent header, sidebar, footer, and prev/next navigation;
              19 documented routes plus a 404.
            </li>
            <li>
              <strong>Search.</strong> A command palette (Ctrl/⌘ K) filtering a
              single navigation registry with keyboard navigation.
            </li>
            <li>
              <strong>Foundations.</strong> Color, typography, spacing, shape and
              motion pages, with computed contrast ratios and live theme-scoped
              previews.
            </li>
            <li>
              <strong>Component pages.</strong> One page per primitive with live
              examples, playgrounds, props tables, and accessibility notes.
            </li>
            <li>
              <strong>Expanded tokens.</strong> Warm neutral palette, editorial
              display serif, fluid display sizes, radii, shadows, and motion
              tokens.
            </li>
            <li>
              <strong>New primitives.</strong> Badge and Kbd; Button gained a
              loading state.
            </li>
            <li>
              <strong>Architecture.</strong> Toast state moved into
              ToastProvider; theme storage key renamed to <code>ds-theme</code>;
              theme and toast contexts split for clean Fast Refresh boundaries.
            </li>
            <li>
              <strong>Modal hardening.</strong> The app root is marked inert
              while a dialog is open, and focus restoration happens after it is
              removed.
            </li>
            <li>
              <strong>SEO.</strong> Per-route title, description, canonical, and
              Open Graph tags; JSON-LD; sitemap; robots; web manifest; SVG
              favicon.
            </li>
            <li>
              <strong>Accessibility.</strong> Skip link, route-change focus
              management, reduced-motion support, labeled playground controls,
              and AA-targeted contrast.
            </li>
            <li>
              <strong>Tests.</strong> WCAG contrast math and a token-sync test
              that fails if tokens.json and tokens.css drift, alongside the
              Button and Input suites.
            </li>
            <li>
              <strong>Tooling.</strong> The broken ESLint script was replaced
              with the installed oxlint; stale Vite template assets were removed.
            </li>
          </ul>
        </div>
      </section>

      <section id="v1" className="section">
        <div className="sectionHead">
          <span className="kicker">1.0.0</span>
          <h2 className="sectionTitle">Initial release</h2>
        </div>

        <div className="prose">
          <ul>
            <li>
              Button, Input, Select, Card, Modal, Toast, and ThemeToggle
              primitives with CSS Modules.
            </li>
            <li>Theme context with localStorage persistence and OS sync.</li>
            <li>
              Token stylesheet (<code>tokens.css</code>) and JSON source of truth.
            </li>
            <li>Vitest + Testing Library setup with Button and Input tests.</li>
            <li>Single-page showcase deploying to Netlify.</li>
          </ul>
        </div>
      </section>
    </DocPage>
  )
}
