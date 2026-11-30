import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import { About } from './About'

describe('About', () => {
  it('shows experience and both schools', () => {
    render(<About />)
    expect(screen.getByText('IT Intern')).toBeInTheDocument()
    expect(screen.getByText(/Ollopa Corporation/)).toBeInTheDocument()
    expect(screen.getByText('Cebu Institute of Technology – University')).toBeInTheDocument()
    expect(screen.getByText('Asian College of Technology – Main Campus')).toBeInTheDocument()
    expect(screen.getByText('Abellana National School')).toBeInTheDocument()
    expect(screen.getByText(/Junior High School/)).toBeInTheDocument()
  })

  it('gives each of the four cards a keyboard-scrollable body', () => {
    render(<About />)
    for (const name of ['Experience', 'Education', 'Résumé & CV', 'Certifications']) {
      const region = screen.getByRole('region', { name })
      expect(region).toHaveAttribute('tabindex', '0')
    }
  })

  it('lists certifications newest first', () => {
    render(<About />)
    const list = screen.getByRole('list', { name: 'Certifications' })
    const first = within(list).getAllByRole('listitem')[0]
    expect(first).toHaveTextContent('AWS Academy Graduate – Generative AI')
  })

  it('offers both PDFs as downloads', () => {
    render(<About />)
    const resume = screen.getByRole('link', { name: /Résumé · 1 page · PDF/ })
    const cv = screen.getByRole('link', { name: /Full CV · 3 pages · PDF/ })
    expect(resume).toHaveAttribute('download')
    expect(resume.getAttribute('href')).toMatch(/John-Anthony-Besanez-Resume\.pdf$/)
    expect(cv).toHaveAttribute('download')
    expect(cv.getAttribute('href')).toMatch(/John-Anthony-Besanez-CV\.pdf$/)
  })
})
