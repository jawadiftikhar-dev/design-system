import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import Checkbox from './Checkbox'

describe('Checkbox', () => {
  it('renders a labeled native checkbox', () => {
    render(<Checkbox label="Accept terms" />)

    const checkbox = screen.getByRole('checkbox', { name: /accept terms/i })
    expect(checkbox).toBeInTheDocument()
    expect(checkbox).not.toBeChecked()
  })

  it('toggles when the label text is clicked', async () => {
    const user = userEvent.setup()
    render(<Checkbox label="Subscribe" />)

    await user.click(screen.getByText('Subscribe'))
    expect(screen.getByRole('checkbox', { name: /subscribe/i })).toBeChecked()
  })

  it('links the description and error message', () => {
    render(
      <Checkbox label="Upload" description="Max 2 MB" error="Choose a file." />
    )

    const checkbox = screen.getByRole('checkbox', { name: /upload/i })
    expect(checkbox).toHaveAttribute('aria-invalid', 'true')
    expect(checkbox).toHaveAccessibleDescription('Choose a file.')
    expect(screen.getByRole('alert')).toHaveTextContent('Choose a file.')
  })

  it('respects the disabled state', () => {
    render(<Checkbox label="Locked" disabled />)
    expect(screen.getByRole('checkbox', { name: /locked/i })).toBeDisabled()
  })
})
