# Design System

[![Download the complete source](https://img.shields.io/badge/Download-Complete_Source_Code-111111?style=flat-square&logo=github)](https://github.com/jawadiftikhar-dev/design-system-template/archive/refs/heads/main.zip)
Prefer to browse the code? [Open the repository](https://github.com/jawadiftikhar-dev/design-system-template).
> **Full documentation:** [docs.jawadiftikhar.com/docs/design-system.html](https://docs.jawadiftikhar.com/docs/design-system.html) - setup, customisation, deployment and connecting real data.

A free, open-source React design system: warm neutral tokens, accessible primitives, and a multi-page documentation site. Download it, read every rule, and make it yours.

- **Live documentation:** https://design-system.jawadiftikhar.com/
- **Repository (download):** https://github.com/jawadiftikhar-dev/design-system-template
- **Author:** [Jawad Iftikhar](https://www.jawadiftikhar.com)

> **Free to download.** Clone or download the repository, copy what you need, and ship it. No account, no license fee, no paywalled components.

---

## Features

- **Token layer** - color, type, spacing, radii, shadows, and motion defined once in `tokens.json`, mapped to CSS custom properties in `tokens.css`, and verified by a sync test.
- **Light and dark themes** - a designed dark mode with its own surfaces, borders, and semantic text values. No flash on load, persisted preference, OS preference sync.
- **15 accessible primitives** - Alert, Badge, Button, Card, Checkbox, Input, Kbd, Modal, Select, Switch, Tabs, Textarea, ThemeToggle, Toast, and Tooltip. Native elements first, ARIA only where needed, visible focus everywhere.
- **Documentation as a product** - 26 routed pages: getting started, foundations (color, typography, spacing, shape & motion), component pages with live examples and props tables, a forms pattern, accessibility guidance, a full search page, changelog, and about.
- **Search** - a command palette (`Ctrl/⌘ K`) plus a dedicated search page with section filters, counts, match highlighting, and URL-addressable queries.
- **SEO-ready** - per-route titles, descriptions, canonical URLs and Open Graph tags, `SoftwareApplication` JSON-LD, sitemap, robots, and a web manifest.
- **Tested** - Vitest + Testing Library for component behavior, toast queue logic, WCAG contrast math, and token synchronization.

---

## Tech stack

| Layer | Choice |
| --- | --- |
| UI | React 19 |
| Build | Vite 8 |
| Routing | React Router 7 |
| Styling | CSS Modules + global design tokens |
| Fonts | Instrument Serif, Inter Tight, JetBrains Mono (self-hosted via Fontsource) |
| Tests | Vitest, Testing Library, jsdom |
| Lint | oxlint |
| Deploy | GitHub Pages (Actions) / Netlify |

---

## Getting started

Requires Node 20 or newer.

```bash
git clone https://github.com/jawadiftikhar-dev/design-system-template.git
cd design-system
npm install
npm run dev
```

The dev server prints a local URL (usually `http://localhost:5173`).

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite with HMR |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Lint `src/` with oxlint |
| `npm test` | Run the Vitest suite once |
| `npm run test:watch` | Run Vitest in watch mode |

---

## Using the system in another project

Copy these into your app and install the peer dependencies (React 19):

```text
src/styles/tokens.css
src/styles/base.css
src/components/
src/context/
src/hooks/        (optional: usePageMeta, useScrollSpy, useCopyToClipboard)
```

Then wrap your root:

```jsx
import { StrictMode } from 'react'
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
)
```

Add the no-flash theme script from `index.html` to your document head so the saved theme applies before first paint.

### Components

```jsx
import {
  Alert, Badge, Button, Card, Checkbox, Input, Kbd, Modal, Select,
  Switch, Tabs, Textarea, ThemeToggle, Tooltip,
} from './components'
import useTheme from './context/useTheme'
import useToast from './context/useToast'
```

Every component accepts `className` and forwards native attributes to its underlying element.

---

## The token pipeline

```text
tokens.json  →  tokens.css  →  components
   values        CSS vars       var(--token)
```

- `tokens.json` is the documented source of truth. It holds raw palette values, `cssVar` names, and descriptions used by the docs pages.
- `tokens.css` maps every token to a custom property and adds theme aliases (`--bg-canvas`, `--text-primary`, ...) that switch on `[data-theme='dark']`.
- `src/lib/tokens.test.js` walks the JSON and fails if a declared variable is missing from the CSS or if a hex value drifts.

Theme preference is stored under `ds-theme` in `localStorage`.

---

## Project structure

```text
design-System/
├── .github/workflows/       # GitHub Pages deployment
├── public/                  # favicon, manifest, robots, sitemap, 404 fallback
├── src/
│   ├── components/
│   │   ├── Alert/           # each primitive: JSX + CSS module (+ test)
│   │   ├── Badge/
│   │   ├── Button/
│   │   ├── Card/
│   │   ├── Checkbox/
│   │   ├── docs/            # documentation shell (header, sidebar, search...)
│   │   ├── Input/
│   │   ├── Kbd/
│   │   ├── Modal/
│   │   ├── Select/
│   │   ├── Switch/
│   │   ├── Tabs/
│   │   ├── Textarea/
│   │   ├── ThemeToggle/
│   │   ├── Toast/
│   │   ├── Tooltip/
│   │   └── index.js         # public barrel
│   ├── context/             # ThemeProvider, ToastProvider
│   ├── data/                # navigation, component inventory, site metadata
│   ├── hooks/               # usePageMeta, useScrollSpy, useCopyToClipboard
│   ├── lib/                 # contrast math, search, token helpers (+ tests)
│   ├── pages/               # one file per route
│   ├── styles/              # tokens.css, base.css, docs.css
│   ├── App.jsx              # routes
│   └── main.jsx
├── tokens.json
├── vite.config.js
└── netlify.toml
```

---

## Accessibility

The system targets WCAG 2.2 AA. Highlights:

- Skip link, landmarks, logical heading order.
- Visible `:focus-visible` rings, never removed.
- Dialogs trap focus, mark the background `inert`, and restore focus.
- Errors are announced and connected with `aria-describedby`.
- Non-essential motion is removed under `prefers-reduced-motion`.
- Route changes move focus to the main landmark.
- Color swatches publish measured contrast ratios.

See the Accessibility page in the docs for the full checklist and honest limits.

---

## SEO

- Unique title and description per route, managed by `usePageMeta`.
- Canonical URLs, Open Graph and Twitter cards.
- JSON-LD `WebSite` + `SoftwareApplication` (free offer) in `index.html`.
- `public/sitemap.xml` and `public/robots.txt`.
- Semantic HTML with real headings and internal links.

When adding a route, set `usePageMeta` props on the page and add the URL to `sitemap.xml`.

---

## Deployment

### GitHub Pages (primary)

Pushes to `main` run `.github/workflows/deploy.yml`: it installs, builds with
the default base (`/`) and publishes `dist/` through GitHub Pages. The
repository's Pages source must be set to **GitHub Actions**. The production site
is served from the root of the custom domain `design-system.jawadiftikhar.com`.

Routing on Pages is handled by the SPA fallback pair:

- `public/404.html` rewrites an unknown path to `/?/<path>`.
- The inline script in `index.html` restores the real path before React boots.

For a project page (`<user>.github.io/<repo>/`), set `VITE_BASE=/<repo>/` and
`pathSegmentsToKeep = 1` in `404.html`.

### Netlify (secondary)

`netlify.toml` builds with `npm run build`, publishes `dist`, and rewrites all
routes to `index.html` for the SPA router. `public/_redirects` mirrors that rule.

---

## Hire me

I build complete, custom websites - premium design, full integrations, and production-ready frontends. If you want this system customized for your brand, or you have a product to build, let's talk:

- **Website / contact:** [jawadiftikhar.com#contact](https://www.jawadiftikhar.com#contact)
- **All projects:** [jawadiftikhar.com/projects](https://www.jawadiftikhar.com/projects)
- **Email:** [hello@jawadiftikhar.com](mailto:hello@jawadiftikhar.com)
- **WhatsApp:** [+92 307 698 7496](https://wa.me/923076987496)

Available for design systems, marketing sites, dashboards, storefronts, and full-stack integrations.

---

## License

MIT © [Jawad Iftikhar](https://www.jawadiftikhar.com). Free to use, modify, and distribute with attribution.

---

## Conventions

- Function components with explicit props and defaults.
- CSS Modules only; no runtime CSS engine.
- No literal color, spacing, type, radius, shadow, or timing value when a token exists.
- New components ship with docs and a test when behavior is non-trivial.

---

## License and asset ownership

The source code is MIT licensed - see [LICENSE](LICENSE).

All custom resources - imagery, brand marks, editorial content and other original assets - are the property of Design System and are licensed by [Jawad Iftikhar](https://www.jawadiftikhar.com). They are not covered by the MIT license and may not be reused without written permission.
