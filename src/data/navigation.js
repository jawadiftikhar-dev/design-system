/**
 * Single source of navigation for the sidebar, search, and prev/next links.
 */
export const navigation = [
  {
    label: 'Start',
    items: [
      {
        label: 'Overview',
        path: '/',
        end: true,
        description: 'The system at a glance',
        keywords: 'home design system introduction',
      },
      {
        label: 'Getting started',
        path: '/getting-started',
        description: 'Install, wire up providers, and ship a first screen',
        keywords: 'install setup providers theme toast usage',
      },
      {
        label: 'Search',
        path: '/search',
        description: 'Find any page, component, or token',
        keywords: 'find filter palette command k',
      },
    ],
  },
  {
    label: 'Foundations',
    items: [
      {
        label: 'Foundations',
        path: '/foundations',
        end: true,
        description: 'The primitives every component is built from',
        keywords: 'tokens overview',
      },
      {
        label: 'Color',
        path: '/foundations/color',
        description: 'Palette, semantic roles, and contrast',
        keywords: 'palette swatch contrast wcag brand semantic neutral',
      },
      {
        label: 'Typography',
        path: '/foundations/typography',
        description: 'Families, scale, weights, and measure',
        keywords: 'font type scale display serif mono',
      },
      {
        label: 'Spacing',
        path: '/foundations/spacing',
        description: 'A 4px rhythm for layout and density',
        keywords: 'space gap padding margin grid',
      },
      {
        label: 'Shape & motion',
        path: '/foundations/elevation',
        description: 'Radii, elevation, and timing',
        keywords: 'radius shadow elevation motion duration easing',
      },
    ],
  },
  {
    label: 'Components',
    items: [
      {
        label: 'All components',
        path: '/components',
        end: true,
        description: 'Every primitive, with live previews',
        keywords: 'library primitives index',
      },
      {
        label: 'Alert',
        path: '/components/alert',
        description: 'Inline status messages with intent',
        keywords: 'callout banner info success warning danger notice',
      },
      {
        label: 'Button',
        path: '/components/button',
        description: 'Actions, sizes, and states',
        keywords: 'action submit primary secondary ghost loading',
      },
      {
        label: 'Card',
        path: '/components/card',
        description: 'Grouped content and actions',
        keywords: 'container surface panel',
      },
      {
        label: 'Checkbox',
        path: '/components/checkbox',
        description: 'Multi-select and consent controls',
        keywords: 'form toggle check consent',
      },
      {
        label: 'Input',
        path: '/components/input',
        description: 'Single-line text entry',
        keywords: 'field text form validation error',
      },
      {
        label: 'Modal',
        path: '/components/modal',
        description: 'Focus-trapped dialogs',
        keywords: 'dialog overlay focus trap escape',
      },
      {
        label: 'Select',
        path: '/components/select',
        description: 'Native dropdowns with custom styling',
        keywords: 'dropdown option form',
      },
      {
        label: 'Switch',
        path: '/components/switch',
        description: 'Instant on/off settings',
        keywords: 'toggle form settings',
      },
      {
        label: 'Tabs',
        path: '/components/tabs',
        description: 'Keyboard-driven section switching',
        keywords: 'navigation tablist panel',
      },
      {
        label: 'Textarea',
        path: '/components/textarea',
        description: 'Multi-line text entry',
        keywords: 'field form long text notes',
      },
      {
        label: 'Theme toggle',
        path: '/components/theme-toggle',
        description: 'Light and dark mode control',
        keywords: 'dark mode theme switch',
      },
      {
        label: 'Toast',
        path: '/components/toast',
        description: 'Transient, queued notifications',
        keywords: 'notification snackbar alert queue',
      },
      {
        label: 'Tooltip',
        path: '/components/tooltip',
        description: 'Short contextual hints',
        keywords: 'hint popover hover focus',
      },
    ],
  },
  {
    label: 'Guidance',
    items: [
      {
        label: 'Forms pattern',
        path: '/patterns/forms',
        description: 'Compose fields into a validated form',
        keywords: 'pattern validation composition',
      },
      {
        label: 'Accessibility',
        path: '/accessibility',
        description: 'What the system guarantees and how to test it',
        keywords: 'a11y wcag keyboard screen reader contrast',
      },
      {
        label: 'Changelog',
        path: '/changelog',
        description: 'What changed, release by release',
        keywords: 'releases versions history',
      },
      {
        label: 'About',
        path: '/about',
        description: 'The stack, the principles, the source',
        keywords: 'project stack react vite license',
      },
    ],
  },
]

export const flatNavigation = navigation.flatMap((section) =>
  section.items.map((item) => ({ ...item, section: section.label }))
)

export function findNavigationIndex(path) {
  return flatNavigation.findIndex((item) => item.path === path)
}
