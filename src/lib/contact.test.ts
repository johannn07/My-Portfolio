import { describe, expect, it } from 'vitest'
import { validateContact } from './contact'

describe('validateContact', () => {
  it('flags all three fields when blank or whitespace-only', () => {
    const { valid, errors } = validateContact({ name: '   ', email: '', message: '\n\t' })
    expect(valid).toBe(false)
    expect(errors).toEqual({
      name: 'Please enter your name.',
      email: 'Please enter a valid email, like name@example.com.',
      message: 'Please write at least 10 characters.',
    })
  })

  it('rejects malformed emails', () => {
    for (const email of ['a@b', 'a @b.com', 'no-at-sign.com']) {
      expect(validateContact({ name: 'A', email, message: 'Hello there!' }).errors.email, email).toBeDefined()
    }
  })

  it('rejects a too-short message', () => {
    expect(validateContact({ name: 'A', email: 'a@b.co', message: 'short' }).errors.message).toBeDefined()
  })

  it('rejects a name over 80 characters and a message over 1000', () => {
    const r = validateContact({ name: 'x'.repeat(81), email: 'a@b.co', message: 'y'.repeat(1001) })
    expect(r.errors.name).toBeDefined()
    expect(r.errors.message).toBeDefined()
  })

  it('accepts a valid message after trimming', () => {
    expect(validateContact({ name: ' Ana ', email: 'ana@example.com', message: 'Hello there, nice site!' })).toEqual({
      valid: true,
      errors: {},
    })
  })
})
