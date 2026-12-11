import { lazy } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import DocsLayout from './components/docs/DocsLayout'

const Home = lazy(() => import('./pages/Home'))
const GettingStarted = lazy(() => import('./pages/GettingStarted'))
const SearchPage = lazy(() => import('./pages/SearchPage'))
const Foundations = lazy(() => import('./pages/Foundations'))
const Color = lazy(() => import('./pages/foundations/Color'))
const Typography = lazy(() => import('./pages/foundations/Typography'))
const Spacing = lazy(() => import('./pages/foundations/Spacing'))
const Elevation = lazy(() => import('./pages/foundations/Elevation'))
const Components = lazy(() => import('./pages/components/Components'))
const AlertPage = lazy(() => import('./pages/components/AlertPage'))
const ButtonPage = lazy(() => import('./pages/components/ButtonPage'))
const CardPage = lazy(() => import('./pages/components/CardPage'))
const CheckboxPage = lazy(() => import('./pages/components/CheckboxPage'))
const InputPage = lazy(() => import('./pages/components/InputPage'))
const ModalPage = lazy(() => import('./pages/components/ModalPage'))
const SelectPage = lazy(() => import('./pages/components/SelectPage'))
const SwitchPage = lazy(() => import('./pages/components/SwitchPage'))
const TabsPage = lazy(() => import('./pages/components/TabsPage'))
const TextareaPage = lazy(() => import('./pages/components/TextareaPage'))
const ToastPage = lazy(() => import('./pages/components/ToastPage'))
const TooltipPage = lazy(() => import('./pages/components/TooltipPage'))
const ThemeTogglePage = lazy(() => import('./pages/components/ThemeTogglePage'))
const FormsPattern = lazy(() => import('./pages/patterns/FormsPattern'))
const Accessibility = lazy(() => import('./pages/Accessibility'))
const Changelog = lazy(() => import('./pages/Changelog'))
const About = lazy(() => import('./pages/About'))
const NotFound = lazy(() => import('./pages/NotFound'))

// GitHub Pages serves the app from /design-system/; Vite's BASE_URL carries it.
const basename = import.meta.env.BASE_URL.replace(/\/$/, '')

export default function App() {
  return (
    <BrowserRouter basename={basename || undefined}>
      <Routes>
        <Route element={<DocsLayout />}>
          <Route index element={<Home />} />
          <Route path="getting-started" element={<GettingStarted />} />
          <Route path="search" element={<SearchPage />} />

          <Route path="foundations" element={<Foundations />} />
          <Route path="foundations/color" element={<Color />} />
          <Route path="foundations/typography" element={<Typography />} />
          <Route path="foundations/spacing" element={<Spacing />} />
          <Route path="foundations/elevation" element={<Elevation />} />

          <Route path="components" element={<Components />} />
          <Route path="components/alert" element={<AlertPage />} />
          <Route path="components/button" element={<ButtonPage />} />
          <Route path="components/card" element={<CardPage />} />
          <Route path="components/checkbox" element={<CheckboxPage />} />
          <Route path="components/input" element={<InputPage />} />
          <Route path="components/modal" element={<ModalPage />} />
          <Route path="components/select" element={<SelectPage />} />
          <Route path="components/switch" element={<SwitchPage />} />
          <Route path="components/tabs" element={<TabsPage />} />
          <Route path="components/textarea" element={<TextareaPage />} />
          <Route path="components/toast" element={<ToastPage />} />
          <Route path="components/tooltip" element={<TooltipPage />} />
          <Route path="components/theme-toggle" element={<ThemeTogglePage />} />

          <Route path="patterns/forms" element={<FormsPattern />} />
          <Route path="accessibility" element={<Accessibility />} />
          <Route path="changelog" element={<Changelog />} />
          <Route path="about" element={<About />} />

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
