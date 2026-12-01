import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import Input from './Input'

describe('Input', () => {
  it('renders an accessible label linked to the input and shows helper text', () => {
    render(
      <Input
        label="Username"
        placeholder="jawad.dev"
        helperText="Use lowercase letters only"
      />
    )

    const input = screen.getByLabelText(/username/i)
    expect(input).toBeInTheDocument()
    expect(input).toHaveAccessibleDescription('Use lowercase letters only')
    expect(input).not.toHaveAttribute('aria-invalid')
  })

  it('displays error message with alert role and wires aria-describedby when invalid', () => {
    render(
      <Input
        label="Email"
        helperText="We will never share your email"
        error="Please enter a valid email address"
      />
    )

    const input = screen.getByLabelText(/email/i)
    const errorAlert = screen.getByRole('alert')

    expect(errorAlert).toHaveTextContent('Please enter a valid email address')
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input).toHaveAccessibleDescription('Please enter a valid email address')
    expect(
      screen.queryByText('We will never share your email')
    ).not.toBeInTheDocument()
  })

  it('supports size and variant classes', () => {
    render(<Input label="Workspace" variant="filled" size="lg" />)
    const input = screen.getByLabelText(/workspace/i)

    expect(input.className).toMatch(/filled/)
    expect(input.className).toMatch(/lg/)
  })

  it('triggers onChange when typing and respects disabled state', async () => {
    const user = userEvent.setup()
    const handleChange = vi.fn()

    const { rerender } = render(
      <Input label="Project" onChange={handleChange} />
    )
    const input = screen.getByLabelText(/project/i)

    await user.type(input, 'Mehfil')
    expect(handleChange).toHaveBeenCalledTimes(6)
    expect(input).toHaveValue('Mehfil')

    rerender(<Input label="Project" disabled />)
    expect(screen.getByLabelText(/project/i)).toBeDisabled()
  })
})