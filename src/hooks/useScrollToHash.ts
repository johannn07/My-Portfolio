import { useEffect } from 'react'

/**
 * On first load, scroll to the section named in the URL hash (e.g. /My-Portfolio/#projects).
 * The browser's own fragment scroll runs before React renders the sections, so it misses.
 * We scroll after the first paint, and again once web fonts settle the layout.
 */
export function useScrollToHash(): void {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (!id) return
    const go = () => document.getElementById(id)?.scrollIntoView({ behavior: 'instant', block: 'start' })
    const raf = requestAnimationFrame(go)
    let cancelled = false
    document.fonts?.ready.then(() => !cancelled && go())
    return () => {
      cancelled = true
      cancelAnimationFrame(raf)
    }
  }, [])
}
