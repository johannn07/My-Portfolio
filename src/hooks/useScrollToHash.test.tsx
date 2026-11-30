import { afterEach, describe, expect, it, vi } from 'vitest'
import { render } from '@testing-library/react'
import { useScrollToHash } from './useScrollToHash'

function Page() {
  useScrollToHash()
  return <section id="projects">Projects</section>
}

afterEach(() => {
  history.replaceState(null, '', '/')
  vi.restoreAllMocks()
})

describe('useScrollToHash', () => {
  it('scrolls the section named in the URL hash into view on first load', async () => {
    const spy = vi.fn()
    Element.prototype.scrollIntoView = spy
    history.replaceState(null, '', '/#projects')

    render(<Page />)
    await new Promise((r) => requestAnimationFrame(() => r(null)))

    expect(spy).toHaveBeenCalled()
    expect(spy.mock.contexts[0]).toBe(document.getElementById('projects'))
  })

  it('does nothing without a hash', async () => {
    const spy = vi.fn()
    Element.prototype.scrollIntoView = spy
    render(<Page />)
    await new Promise((r) => requestAnimationFrame(() => r(null)))
    expect(spy).not.toHaveBeenCalled()
  })
})
