import { useEffect } from 'react'

const SELECTOR = '[data-reveal], [data-draw]'

/**
 * Fades `[data-reveal]` elements in as they scroll into view (once each).
 * Elements added later (e.g. repo cards after the API responds) are picked up too.
 * Without IntersectionObserver, or with reduced motion, everything shows at once.
 * The hidden state only applies while <html> has `reveal-ready`, so content is
 * never hidden if this hook doesn't run.
 */
export function useReveal(): void {
  useEffect(() => {
    const root = document.documentElement
    const showAll = () => document.querySelectorAll(SELECTOR).forEach((el) => el.classList.add('is-visible'))

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
    if (typeof IntersectionObserver === 'undefined' || reduced) {
      showAll()
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          // Doodles replay: they un-draw when they leave the screen and draw again on return.
          if (e.target.hasAttribute('data-draw')) {
            e.target.classList.toggle('is-visible', e.isIntersecting)
            continue
          }
          if (!e.isIntersecting) continue
          e.target.classList.add('is-visible')
          io.unobserve(e.target)
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
    )

    const observeNew = () =>
      document.querySelectorAll(`${SELECTOR}:not(.is-visible)`).forEach((el) => io.observe(el))

    observeNew()
    root.classList.add('reveal-ready')

    const mo = typeof MutationObserver !== 'undefined' ? new MutationObserver(observeNew) : null
    mo?.observe(document.body, { childList: true, subtree: true })

    return () => {
      io.disconnect()
      mo?.disconnect()
      root.classList.remove('reveal-ready')
    }
  }, [])
}
