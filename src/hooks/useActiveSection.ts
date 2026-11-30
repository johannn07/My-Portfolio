import { useEffect, useState } from 'react'
import { sectionIndexAt } from '../lib/motion'

/**
 * Id of the section currently being read: the last section anchor that has
 * scrolled above 40% of the viewport. Uses the anchors (not the sticky sections),
 * so pinned sections don't confuse it.
 */
export function useActiveSection(ids: readonly string[]): string {
  const [active, setActive] = useState(ids[0] ?? '')

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const anchors = ids.map((id) => document.getElementById(id))
      const tops = anchors.map((a) => (a ? a.getBoundingClientRect().top + window.scrollY : Infinity))
      const i = sectionIndexAt(window.scrollY + window.innerHeight * 0.4, tops)
      if (i >= 0 && anchors[i]) setActive(ids[i])
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [ids])

  return active
}
