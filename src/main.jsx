import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Self-hosted typefaces (no third-party font requests).
import '@fontsource/instrument-serif/400.css'
import '@fontsource/instrument-serif/400-italic.css'
import '@fontsource-variable/inter-tight'
import '@fontsource-variable/jetbrains-mono'

import './styles/tokens.css'
import './styles/base.css'
import './styles/docs.css'

import ThemeProvider from './context/ThemeProvider'
import ToastProvider from './context/ToastProvider'
import App from './App'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <ToastProvider>
        <App />
      </ToastProvider>
    </ThemeProvider>
  </StrictMode>
)
