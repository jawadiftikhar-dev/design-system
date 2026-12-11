/**
 * The public primitive inventory. Used for counts and the components index.
 * Entries without their own page point at the components overview.
 */
export const primitives = [
  { name: 'Alert', tag: 'Feedback', path: '/components/alert' },
  { name: 'Badge', tag: 'Status', path: '/components' },
  { name: 'Button', tag: 'Action', path: '/components/button' },
  { name: 'Card', tag: 'Layout', path: '/components/card' },
  { name: 'Checkbox', tag: 'Form', path: '/components/checkbox' },
  { name: 'Input', tag: 'Form', path: '/components/input' },
  { name: 'Kbd', tag: 'Utility', path: '/components' },
  { name: 'Modal', tag: 'Overlay', path: '/components/modal' },
  { name: 'Select', tag: 'Form', path: '/components/select' },
  { name: 'Switch', tag: 'Form', path: '/components/switch' },
  { name: 'Tabs', tag: 'Navigation', path: '/components/tabs' },
  { name: 'Textarea', tag: 'Form', path: '/components/textarea' },
  { name: 'Theme toggle', tag: 'Utility', path: '/components/theme-toggle' },
  { name: 'Toast', tag: 'Feedback', path: '/components/toast' },
  { name: 'Tooltip', tag: 'Overlay', path: '/components/tooltip' },
]

export const primitiveCount = primitives.length
