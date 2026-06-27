import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import App from './App'

afterEach(() => {
  cleanup()
})

describe('XChat app', () => {
  it('shows the login screen before a user signs in', () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: /welcome back to xchat/i })).toBeInTheDocument()
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument()
  })

  it('shows the contact list first on mobile and opens the chat view when a contact is selected', () => {
    Object.defineProperty(window, 'innerWidth', {
      configurable: true,
      writable: true,
      value: 375,
    })

    render(<App />)

    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'alicia@example.com' } })
    fireEvent.change(screen.getByLabelText(/password/i), { target: { value: 'demo123' } })
    fireEvent.click(screen.getByRole('button', { name: /sign in/i }))

    expect(screen.getByText(/contacts/i)).toBeInTheDocument()
    expect(screen.queryByPlaceholderText(/message jules carter/i)).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /jules carter/i }))

    expect(screen.getByPlaceholderText(/message jules carter/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /back to contacts/i })).toBeInTheDocument()
  })
})
