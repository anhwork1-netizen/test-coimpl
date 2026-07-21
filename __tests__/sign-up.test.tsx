import { afterEach, expect, test } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import SignUpPage from '@/app/sign-up/page'

afterEach(() => {
  cleanup()
})

test('SignUpPage renders the heading', () => {
  render(<SignUpPage />)
  expect(
    screen.getByRole('heading', { level: 1, name: 'Create an account' })
  ).toBeDefined()
})

test('SignUpPage renders the form fields', () => {
  render(<SignUpPage />)
  expect(screen.getByLabelText('Name')).toBeDefined()
  expect(screen.getByLabelText('Email')).toBeDefined()
  expect(screen.getByLabelText('Password')).toBeDefined()
  expect(screen.getByLabelText('Confirm password')).toBeDefined()
})

test('SignUpPage renders the submit button', () => {
  render(<SignUpPage />)
  const buttons = screen.getAllByRole('button', { name: 'Create account' })
  expect(buttons.length).toBe(1)
})
