import { useEffect } from 'react'
import { stickyTop } from '../lib/motion'

/**
 * Gives every `[data-stack]` section a `--stick-top` so it pins at the right moment:
 * short sections just under the header, tall ones once their bottom reaches the
 * bottom of the screen (so nothing is ever cut off before the next one slides over).
 */
export function useStickyStack(): void {
  useEffect(() => {
    const sections = [...document.querySelectorAll<HTMLElement>('[data-stack]')]
    const headerH = () => document.querySelector('header')?.getBoundingClientRect().height ?? 64
    const update = () => {
      const h = headerH()
      for (const s of sections) s.style.setProperty('--stick-top', `${stickyTop(h, window.innerHeight, s.offsetHeight)}px`)
    }
    update()
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(update) : null
    sections.forEach((s) => ro?.observe(s))
    window.addEventListener('resize', update)
    return () => {
      ro?.disconnect()
      window.removeEventListener('resize', update)
    }
  }, [])
}
