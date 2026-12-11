import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import Tabs from './Tabs'

const items = [
  { value: 'one', label: 'First', content: <p>First panel</p> },
  { value: 'two', label: 'Second', content: <p>Second panel</p> },
  { value: 'three', label: 'Third', content: <p>Third panel</p>, disabled: true },
]

describe('Tabs', () => {
  it('renders the tablist and the first panel by default', () => {
    render(<Tabs items={items} />)

    expect(screen.getAllByRole('tab')).toHaveLength(3)
    expect(screen.getByRole('tab', { name: 'First' })).toHaveAttribute(
      'aria-selected',
      'true'
    )
    expect(screen.getByText('First panel')).toBeVisible()
    expect(screen.getByText('Second panel')).not.toBeVisible()
  })

  it('switches panels on click and calls onChange', async () => {
    const user = userEvent.setup()
    const handleChange = vi.fn()
    render(<Tabs items={items} onChange={handleChange} />)

    await user.click(screen.getByRole('tab', { name: 'Second' }))

    expect(screen.getByText('Second panel')).toBeVisible()
    expect(screen.getByText('First panel')).not.toBeVisible()
    expect(screen.getByRole('tab', { name: 'Second' })).toHaveAttribute(
      'aria-selected',
      'true'
    )
    expect(handleChange).toHaveBeenCalledWith('two')
  })

  it('moves selection with arrow keys and skips disabled tabs', async () => {
    const user = userEvent.setup()
    render(<Tabs items={items} />)

    await user.click(screen.getByRole('tab', { name: 'First' }))
    await user.keyboard('{ArrowRight}')

    expect(screen.getByRole('tab', { name: 'Second' })).toHaveFocus()
    expect(screen.getByText('Second panel')).toBeInTheDocument()

    // Right again wraps past the disabled third tab back to the first.
    await user.keyboard('{ArrowRight}')
    expect(screen.getByRole('tab', { name: 'First' })).toHaveFocus()
  })

  it('supports Home and End', async () => {
    const user = userEvent.setup()
    render(<Tabs items={items} defaultValue="two" />)

    await user.click(screen.getByRole('tab', { name: 'Second' }))
    await user.keyboard('{Home}')
    expect(screen.getByRole('tab', { name: 'First' })).toHaveFocus()

    await user.keyboard('{End}')
    expect(screen.getByRole('tab', { name: 'Second' })).toHaveFocus()
  })
})
