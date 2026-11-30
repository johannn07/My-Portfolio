import { useRef, useState, type FormEvent } from 'react'
import { FiSend } from 'react-icons/fi'
import { profile } from '../../content/profile'
import { validateContact, type ContactErrors, type ContactField, type ContactValues } from '../../lib/contact'
import { Section } from '../Section/Section'
import { useToast } from '../Toast/Toast'
import styles from './ContactForm.module.css'

const EMPTY: ContactValues = { name: '', email: '', message: '' }
const ORDER: ContactField[] = ['name', 'email', 'message']

export function ContactForm() {
  const [values, setValues] = useState<ContactValues>(EMPTY)
  const [errors, setErrors] = useState<ContactErrors>({})
  const refs = useRef<Partial<Record<ContactField, HTMLInputElement | HTMLTextAreaElement | null>>>({})
  const toast = useToast()

  const update = (field: ContactField) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [field]: e.target.value }))
    // Clear a field's error as soon as the user starts fixing it.
    if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }))
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const result = validateContact(values)
    setErrors(result.errors)
    if (!result.valid) {
      const first = ORDER.find((f) => result.errors[f])
      if (first) refs.current[first]?.focus()
      return
    }
    // No backend by design (per the challenge brief): confirm and reset.
    toast.show(`Thanks, ${values.name.trim()}! Your message was sent.`)
    setValues(EMPTY)
  }

  const fieldProps = (field: ContactField) => ({
    id: `contact-${field}`,
    name: field,
    value: values[field],
    onChange: update(field),
    'aria-invalid': errors[field] ? true : undefined,
    'aria-describedby': errors[field] ? `contact-${field}-error` : undefined,
    className: styles.input,
  })

  const errorFor = (field: ContactField) =>
    errors[field] ? (
      <p id={`contact-${field}-error`} className={styles.error}>
        {errors[field]}
      </p>
    ) : null

  return (
    <Section id="contact" title="Let's talk" intro="Have an internship opening, a project, or just want to say hi? Send a message.">
      <div className={styles.layout}>
        <form className={styles.form} onSubmit={onSubmit} noValidate data-reveal>
          <div className={styles.row}>
            <div className={styles.field}>
              <label htmlFor="contact-name" className={styles.label}>
                Name
              </label>
              <input
                {...fieldProps('name')}
                ref={(el) => {
                  refs.current.name = el
                }}
                type="text"
                autoComplete="name"
                placeholder="Juan Dela Cruz…"
              />
              {errorFor('name')}
            </div>
            <div className={styles.field}>
              <label htmlFor="contact-email" className={styles.label}>
                Email
              </label>
              <input
                {...fieldProps('email')}
                ref={(el) => {
                  refs.current.email = el
                }}
                type="email"
                inputMode="email"
                autoComplete="email"
                spellCheck={false}
                placeholder="name@example.com"
              />
              {errorFor('email')}
            </div>
          </div>
          <div className={styles.field}>
            <label htmlFor="contact-message" className={styles.label}>
              Message
            </label>
            <textarea
              {...fieldProps('message')}
              ref={(el) => {
                refs.current.message = el
              }}
              rows={5}
              autoComplete="off"
              placeholder="Hi John, I'd love to chat about…"
            />
            {errorFor('message')}
          </div>
          <button type="submit" className={styles.submit}>
            <FiSend aria-hidden="true" /> Send message
          </button>
        </form>

        <aside className={styles.direct} aria-labelledby="direct-heading" data-reveal>
          <h3 id="direct-heading" className={styles.directTitle}>
            Or reach me directly
          </h3>
          <ul className={styles.directList}>
            {profile.links.map(({ label, href, icon: Icon, display }) => (
              <li key={label}>
                <a
                  href={href}
                  className={styles.directLink}
                  {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  {Icon && <Icon aria-hidden="true" />}
                  <span>
                    <span className={styles.directLabel}>{label}</span>
                    <span className={styles.directValue}>{display ?? href}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </Section>
  )
}
