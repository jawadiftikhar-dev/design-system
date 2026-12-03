# Mehfil Design System

A modern, accessible React UI component library and design token system built with **React**, **Vite**, **CSS Modules**, and **CSS Custom Properties**. Includes global design tokens, light/dark theme persistence, form controls, layout and feedback components, and an automated Vitest test suite.

- **Live Demo (Netlify):** [https://design-system-app.netlify.app](https://design-system-app.netlify.app)
- **GitHub Repository:** [https://github.com/jawadiftikhar-dev/design-system](https://github.com/jawadiftikhar-dev/design-system)

---

## 📦 Installation & Local Setup

### 1. Clone the Repository

```bash
git clone https://github.com/jawadiftikhar-dev/design-system.git
cd design-system
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start the Demo & Development Server

```bash
npm run dev
```

### 4. Using in Another React Project

Copy `src/styles/tokens.css`, `src/context/`, and `src/components/` into your React project (or link this package locally), then load the global tokens once and wrap your root app with `ThemeProvider` in **`src/main.jsx`**:

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/tokens.css'
import './index.css'
import App from './App.jsx'
import { ThemeProvider } from './components'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </StrictMode>
)
```

*(Optional)* Add the tiny no-flash script inside `<head>` of `index.html` so saved dark mode applies before first paint:

```html
<script>
  ;(function () {
    try {
      var saved = localStorage.getItem('mehfil-theme')
      var theme =
        saved === 'light' || saved === 'dark'
          ? saved
          : window.matchMedia('(prefers-color-scheme: dark)').matches
            ? 'dark'
            : 'light'
      document.documentElement.setAttribute('data-theme', theme)
    } catch (e) {
      document.documentElement.setAttribute('data-theme', 'light')
    }
  })()
</script>
```

---

## 🧩 Usage Examples

All components and hooks are exported from the main barrel file **`src/components/index.js`**:

```jsx
import {
  Button,
  Input,
  Select,
  Card,
  Modal,
  Toast,
  useToast,
  ThemeToggle,
  useTheme,
} from './components'
```

### Buttons

```jsx
<Button variant="primary" size="md" onClick={handleSave}>
  Save Changes
</Button>
<Button variant="secondary" size="sm">Cancel</Button>
<Button variant="ghost" size="lg">Learn More</Button>
<Button variant="primary" error>Delete Item</Button>
```

### Form Inputs & Selects

```jsx
<Input
  label="Work Email"
  type="email"
  variant="outline"
  size="md"
  placeholder="name@mehfil.dev"
  error={emailError}
/>

<Select
  label="Team Role"
  variant="filled"
  options={[
    { value: 'designer', label: 'Product Designer' },
    { value: 'frontend', label: 'Frontend Engineer' },
  ]}
  value={role}
  onChange={(e) => setRole(e.target.value)}
  error={roleError}
/>
```

### Cards

```jsx
<Card
  title="Event Invitation"
  subtitle="Mehfil Design Review"
  variant="elevated"
  actions={
    <>
      <Button size="sm" variant="ghost">Decline</Button>
      <Button size="sm" variant="primary">Accept</Button>
    </>
  }
>
  Join the weekly UI review session to inspect updated token contrast and states.
</Card>
```

### Accessible Modal

```jsx
const [open, setOpen] = useState(false)

<Button onClick={() => setOpen(true)}>Open Modal</Button>

<Modal
  isOpen={open}
  onClose={() => setOpen(false)}
  title="Confirm Action"
  description="Press Escape or Tab to navigate safely inside the dialog."
  footer={<Button onClick={() => setOpen(false)}>Close</Button>}
>
  Focus is trapped inside the dialog and restored to the trigger button on close.
</Modal>
```

### Toast Notifications

```jsx
const { toasts, addToast, removeToast } = useToast()

<Button
  onClick={() =>
    addToast({
      title: 'Saved',
      message: 'Workspace settings updated.',
      variant: 'success',
      duration: 4000,
    })
  }
>
  Notify
</Button>

<Toast toasts={toasts} onDismiss={removeToast} />
```

### Theme Switching

```jsx
const { theme, toggleTheme } = useTheme()

// Pre-built accessible toggle button:
<ThemeToggle />
```

---

## 🧪 Running Tests

The component test suite uses **Vitest** and **React Testing Library** to test `Button` and `Input` rendering, variants, accessibility attributes, user events, and error states.

```bash
# Run all tests once
npm test

# Run tests in watch mode
npm run test:watch
```

---

## 🌐 Build & Deployment

Build the production bundle:

```bash
npm run build
```

Deploy to Netlify (configured via `netlify.toml`):

```bash
netlify deploy --prod --dir=dist
```

---

## 📁 Project Structure

```text
design-system/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Button/          # Button.jsx, Button.module.css, Button.test.jsx
│   │   ├── Input/           # Input.jsx, Input.module.css, Input.test.jsx
│   │   ├── Select/          # Select.jsx, Select.module.css
│   │   ├── Card/            # Card.jsx, Card.module.css
│   │   ├── Modal/           # Modal.jsx, Modal.module.css
│   │   ├── Toast/           # Toast.jsx, Toast.module.css, useToast.js
│   │   ├── ThemeToggle/     # ThemeToggle.jsx, ThemeToggle.module.css
│   │   └── index.js         # Main barrel export file
│   ├── context/
│   │   ├── ThemeContext.jsx # ThemeProvider + localStorage/OS sync
│   │   └── useTheme.js
│   ├── styles/
│   │   └── tokens.css       # Global Light & Dark CSS variables
│   ├── test/
│   │   └── setup.js         # Vitest + jest-dom setup
│   ├── App.jsx
│   └── main.jsx
├── tokens.json              # Core colors, fonts, and spacing JSON
├── netlify.toml             # Netlify build & publish settings
├── vite.config.js
└── package.json
```

---

## ✅ Checklist

- [x] `README.md` with clear installation and usage code snippets
- [x] 8 passing unit tests for `Button` and `Input` components
- [x] Demo site live on Netlify with a public URL