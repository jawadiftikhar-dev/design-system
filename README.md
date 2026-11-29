# Apex / Mehfil Design System

A clean, modern Design System built with **React**, **Vite**, **JSON design tokens**, **CSS Modules**, and **global CSS variables**. It serves as a single source of truth for brand colors, typography, spacing, accessible UI components, and persistent Light/Dark theming.

🔗 **Live Demo:** [https://jawadiftikhar-dev.github.io/design-system/](https://jawadiftikhar-dev.github.io/design-system/)  
📦 **Repository:** [https://github.com/jawadiftikhar-dev/design-system](https://github.com/jawadiftikhar-dev/design-system)

---

## ✨ Features

- **Single Source of Truth (`tokens.json`)** — Structured JSON definitions for colors, font families, type scale, font weights, and spacing tokens.
- **Global CSS Variables (`src/styles/tokens.css`)** — Every color, surface, shadow, and spacing value uses CSS custom properties with zero hardcoded component colors.
- **Theme Context & Zero-Flash Persistence** — `ThemeProvider`, `useTheme`, `ThemeToggle`, `localStorage` persistence, OS `prefers-color-scheme` fallback, and an inline `<head>` script in `index.html` to eliminate light-mode flash on reload.
- **Accessible Form, Layout & Feedback Components** — Built with scoped **CSS Modules** (`*.module.css`) and exported from `src/components/index.js`.

---

## 📁 Project Structure

```text
design-system/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Button/
│   │   ├── Card/
│   │   ├── Input/
│   │   ├── Modal/
│   │   ├── Select/
│   │   ├── ThemeToggle/
│   │   ├── Toast/
│   │   └── index.js        # Main barrel export file
│   ├── context/
│   │   ├── ThemeContext.jsx
│   │   └── useTheme.js
│   ├── styles/
│   │   └── tokens.css      # Global CSS variables (Light & Dark themes)
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── tokens.json             # Single source of truth for design tokens
├── index.html              # No-flash theme script & Google Fonts
├── package.json
└── vite.config.js
```

---

## 🧩 Core Components

All design system components and theme utilities are exported from `src/components/index.js`:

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
  ThemeProvider,
  useTheme,
} from './components'
```

| Component | Key Features |
| --- | --- |
| `Button` | `primary`, `secondary`, `ghost` variants; `sm`, `md`, `lg` sizes; `error` state |
| `Input` | `outline`, `filled` variants; `sm`, `md`, `lg` sizes; `aria-invalid` & `aria-describedby` error wiring |
| `Select` | `outline`, `filled` variants; `sm`, `md`, `lg` sizes; accessible option list & error wiring |
| `Card` | Conditional `header`/`title`, `body`/`children`, and `footer`/`actions` slots; `default`, `elevated`, `outlined` variants |
| `Modal` | Portal rendering, body scroll lock, dynamic `Tab` focus trapping, `Escape` key handler, and focus restoration |
| `Toast` & `useToast` | Auto-dismissing notification queue with ref-based timers, unmount cleanup, and message deduplication |
| `ThemeProvider` & `useTheme` | Global light/dark theme context with `localStorage` persistence, OS preference fallback, and zero-flash startup |
| `ThemeToggle` | Accessible toggle button connected to `ThemeContext` |

---

## 🚀 Getting Started

```bash
git clone https://github.com/jawadiftikhar-dev/design-system.git
cd design-system
npm install
npm run dev
```

---

## 🌐 Deployment (GitHub Pages)

```bash
npm run deploy
```

---

## ✅ Checklist

- [x] `tokens.json` with core colors, fonts, and spacing
- [x] Global CSS variables in `src/styles/tokens.css` (zero hardcoded component colors)
- [x] `Button`, `Input`, and `Select` components with CSS Modules & error states
- [x] `Card` component with title/header, body, and action/footer slots
- [x] `Modal` component with dynamic focus trap, `Escape` support, and focus restore
- [x] `Toast` component with auto-dismiss queue and deduplication
- [x] `ThemeContext` (`ThemeProvider`, `useTheme`) and `ThemeToggle` with `localStorage` persistence & no-flash script
- [x] All components exported from `src/components/index.js`

---

## 👤 Author

**Jawad Iftikhar**  
GitHub: [@jawadiftikhar-dev](https://github.com/jawadiftikhar-dev)