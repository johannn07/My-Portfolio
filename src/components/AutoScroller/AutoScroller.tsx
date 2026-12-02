import { useEffect, useRef, useState, type ReactNode } from 'react'
import { skipTabOrder } from '../../lib/a11y'
import { wrapOffset } from '../../lib/motion'
import styles from './AutoScroller.module.css'

const COPIES = 3 // the real set + 2 hidden copies, so the loop never shows a gap

type Item = { key: string; node: ReactNode }
type Props = { label: string; items: Item[]; speed?: number; className?: string }

/**
 * A row that slowly drifts sideways by itself and loops forever.
 * - Hover (or keyboard focus) pauses it; while hovered, the mouse wheel moves it sideways.
 * - No scrollbar or arrows. Touch screens (no hover) can still swipe it.
 * - Reduced motion: no drift, but hover-wheel and swipe still work.
 * Positions go straight to `transform` each frame — no React re-renders.
 * The hidden looping copies are only rendered once the row comes within ~400px of the
 * screen, so they don't add to the page's first render.
 */
export function AutoScroller({ label, items, speed = 0.3, className = '' }: Props) {
  const viewport = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLUListElement>(null)
  // Without IntersectionObserver we can't tell when it's near, so render the copies straight away.
  const [looping, setLooping] = useState(() => typeof IntersectionObserver === 'undefined')
  const copies = looping ? COPIES : 1

  useEffect(() => {
    const vp = viewport.current
    if (looping || !vp) return
    const near = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setLooping(true)
      },
      { rootMargin: '400px 0px' },
    )
    near.observe(vp)
    return () => near.disconnect()
  }, [looping])

  useEffect(() => {
    const vp = viewport.current
    const tr = track.current
    if (!vp || !tr) return
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false

    let offset = 0
    let raf = 0
    let paused = false
    let visible = typeof IntersectionObserver === 'undefined'
    const loopWidth = () => tr.scrollWidth / copies
    const paint = () => {
      offset = wrapOffset(offset, loopWidth())
      tr.style.transform = `translate3d(${offset}px, 0, 0)`
    }
    const tick = () => {
      if (!paused && !reduced) {
        offset -= speed
        paint()
      }
      raf = visible ? requestAnimationFrame(tick) : 0
    }
    const start = () => {
      if (!raf && visible) raf = requestAnimationFrame(tick)
    }

    // Wheel moves the row while the pointer is over it (vertical wheel → sideways).
    const onWheel = (e: WheelEvent) => {
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY
      if (!delta) return
      e.preventDefault()
      offset -= delta * (e.deltaMode === 1 ? 16 : 1)
      paint()
    }
    const pause = () => (paused = true)
    const resume = () => (paused = false)

    // Touch: drag to swipe (there's no hover on phones).
    let dragX: number | null = null
    // Was the last interaction a pointer (click/tap) rather than the keyboard?
    let viaPointer = false
    const onPointerDown = (e: PointerEvent) => {
      viaPointer = true
      if (e.pointerType !== 'touch') return
      dragX = e.clientX
      paused = true
    }
    const onPointerMove = (e: PointerEvent) => {
      if (dragX === null) return
      offset += e.clientX - dragX
      dragX = e.clientX
      paint()
    }
    const onPointerUp = () => {
      if (dragX === null) return
      dragX = null
      paused = false
    }

    // Keyboard: bring a focused card into view. Not for clicks — a click focuses the link too,
    // and jumping then would move the card away before mouse-up, so the click would be lost.
    const onKeyDown = () => (viaPointer = false)
    const onFocusIn = (e: FocusEvent) => {
      paused = true
      if (viaPointer) return
      const li = (e.target as HTMLElement).closest('li')
      if (li) {
        offset = -li.offsetLeft + 4
        paint()
      }
    }

    vp.addEventListener('wheel', onWheel, { passive: false })
    vp.addEventListener('mouseenter', pause)
    vp.addEventListener('mouseleave', resume)
    vp.addEventListener('focusin', onFocusIn)
    vp.addEventListener('focusout', resume)
    vp.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('pointermove', onPointerMove)
    window.addEventListener('pointerup', onPointerUp)
    window.addEventListener('pointercancel', onPointerUp)
    window.addEventListener('keydown', onKeyDown)

    const io =
      typeof IntersectionObserver === 'undefined'
        ? null
        : new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting
            if (visible) start()
          })
    io?.observe(vp)
    start()

    return () => {
      cancelAnimationFrame(raf)
      io?.disconnect()
      vp.removeEventListener('wheel', onWheel)
      vp.removeEventListener('mouseenter', pause)
      vp.removeEventListener('mouseleave', resume)
      vp.removeEventListener('focusin', onFocusIn)
      vp.removeEventListener('focusout', resume)
      vp.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
      window.removeEventListener('pointercancel', onPointerUp)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [speed, items.length, copies])

  return (
    <div ref={viewport} className={`${styles.viewport} ${className}`} data-autoscroll>
      <ul ref={track} className={styles.track} aria-label={label}>
        {Array.from({ length: copies }, (_, copy) =>
          items.map(({ key, node }) =>
            copy === 0 ? (
              <li key={key} className={styles.item}>
                {node}
              </li>
            ) : (
              <li key={`${key}-copy${copy}`} className={styles.item} aria-hidden="true" ref={skipTabOrder}>
                {node}
              </li>
            ),
          ),
        )}
      </ul>
    </div>
  )
}
