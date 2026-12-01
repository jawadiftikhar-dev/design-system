import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import Button from './Button'

describe('Button', () => {
  it('renders children and applies default primary variant and md size', () => {
    render(<Button>Save Changes</Button>)
    const button = screen.getByRole('button', { name: /save changes/i })

    expect(button).toBeInTheDocument()
    expect(button).toHaveAttribute('type', 'button')
    expect(button.className).toMatch(/primary/)
    expect(button.className).toMatch(/md/)
  })

  it('supports secondary and ghost variants along with sm and lg sizes', () => {
    const { rerender } = render(
      <Button variant="secondary" size="sm">
        Cancel
      </Button>
    )
    const button = screen.getByRole('button', { name: /cancel/i })

    expect(button.className).toMatch(/secondary/)
    expect(button.className).toMatch(/sm/)

    rerender(
      <Button variant="ghost" size="lg">
        Learn More
      </Button>
    )
    expect(button.className).toMatch(/ghost/)
    expect(button.className).toMatch(/lg/)
  })

  it('calls onClick when enabled and ignores clicks when disabled', async () => {
    const user = userEvent.setup()
    const handleClick = vi.fn()

    const { rerender } = render(
      <Button onClick={handleClick}>Submit</Button>
    )
    await user.click(screen.getByRole('button', { name: /submit/i }))
    expect(handleClick).toHaveBeenCalledTimes(1)

    rerender(
      <Button onClick={handleClick} disabled>
        Submit
      </Button>
    )
    const disabledButton = screen.getByRole('button', { name: /submit/i })
    expect(disabledButton).toBeDisabled()
    await user.click(disabledButton)
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('applies error styling and aria-invalid when error prop is true', () => {
    render(<Button error>Delete</Button>)
    const button = screen.getByRole('button', { name: /delete/i })

    expect(button).toHaveAttribute('aria-invalid', 'true')
    expect(button.className).toMatch(/error/)
  })
})