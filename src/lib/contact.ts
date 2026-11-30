export type ContactValues = { name: string; email: string; message: string }
export type ContactField = keyof ContactValues
export type ContactErrors = Partial<Record<ContactField, string>>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** Validates trimmed values; `errors` holds one human-readable message per bad field. */
export function validateContact(v: ContactValues): { valid: boolean; errors: ContactErrors } {
  const name = v.name.trim()
  const email = v.email.trim()
  const message = v.message.trim()
  const errors: ContactErrors = {}

  if (!name) errors.name = 'Please enter your name.'
  else if (name.length > 80) errors.name = 'Please keep your name under 80 characters.'

  if (!EMAIL.test(email)) errors.email = 'Please enter a valid email, like name@example.com.'

  if (message.length < 10) errors.message = 'Please write at least 10 characters.'
  else if (message.length > 1000) errors.message = 'Please keep your message under 1,000 characters.'

  return { valid: Object.keys(errors).length === 0, errors }
}
