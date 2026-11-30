import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/react'
import { Ticker } from './Ticker'

describe('Ticker', () => {
  it('repeats the words twice for a seamless loop and stays out of the accessibility tree', () => {
    const { container } = render(<Ticker words={['Alpha', 'Beta']} />)
    const band = container.firstElementChild as HTMLElement
    expect(band).toHaveAttribute('aria-hidden', 'true')
    const texts = [...band.querySelectorAll('[data-word]')].map((el) => el.textContent)
    expect(texts).toEqual(['Alpha', 'Beta', 'Alpha', 'Beta'])
  })

  it('can run in reverse', () => {
    const { container } = render(<Ticker words={['A']} reverse />)
    expect(container.firstElementChild).toHaveAttribute('data-reverse', 'true')
  })
})
