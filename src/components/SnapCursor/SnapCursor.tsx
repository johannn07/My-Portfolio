import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { CLICKABLE, targetKind } from '../../lib/cursor'
import { useMedia } from '../../hooks/useMedia'
import styles from './SnapCursor.module.css'

const FINE_POINTER = '(hover: hover) and (pointer: fine)'
const REDUCED = '(prefers-reduced-motion: reduce)'
const PAD = 6 // px of breathing room between the ring and the control it wraps

/**
 * The site's pointer (mouse only — touch screens keep their own): a small dot that follows
 * the mouse exactly, and a ring that sits around it and snaps to wrap whatever clickable
 * thing is under it, matching its rounded corners. Dot positions go straight to `transform`
 * on every move (no easing), so it never lags behind the real pointer.
 */
export function SnapCursor() {
  const fine = useMedia(FINE_POINTER)
  const reduced = useMedia(REDUCED)
  return fine ? <SnapLayer reduced={reduced} /> : null
}

function SnapLayer({ reduced }: { reduced: boolean }) {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [snapped, setSnapped] = useState(false)
  const [down, setDown] = useState(false)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    root.setAttribute('data-snap-cursor', '') // hides the native pointer (see CSS)
    const dot = dotRef.current!
    const ring = ringRef.current!
    let x = -100
    let y = -100
    let target: Element | null = null
    let visible = false

    const placeRing = () => {
      if (target) {
        const r = target.getBoundingClientRect()
        const radius = parseFloat(getComputedStyle(target).borderTopLeftRadius) || 8
        ring.style.transform = `translate3d(${r.left - PAD}px, ${r.top - PAD}px, 0)`
        ring.style.width = `${r.width + PAD * 2}px`
        ring.style.height = `${r.height + PAD * 2}px`
        ring.style.borderRadius = `${Math.min(radius + PAD, (r.height + PAD * 2) / 2)}px`
      } else {
        ring.style.transform = `translate3d(${x - 16}px, ${y - 16}px, 0)`
        ring.style.width = '32px'
        ring.style.height = '32px'
        ring.style.borderRadius = '999px'
      }
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse') return
      x = e.clientX
      y = e.clientY
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`
      if (!visible) {
        visible = true
        setShown(true)
      }
      if (!target) placeRing()
    }
    const onOver = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse') return
      const t = e.target as Element | null
      // `data-snap` marks the visual box to wrap when the link inside is smaller (e.g. a card
      // whose title link is stretched over it).
      target = targetKind(t) === 'link' ? (t?.closest('[data-snap]') ?? t?.closest(CLICKABLE) ?? null) : null
      setSnapped(target !== null)
      placeRing()
      if (target && !raf) raf = requestAnimationFrame(follow)
    }
    // While snapped, re-measure every frame: the control may still be animating in, lifting on
    // hover, scrolling, or sliding in a carousel. Stops as soon as nothing is wrapped.
    let raf = 0
    const follow = () => {
      if (!target) {
        raf = 0
        return
      }
      placeRing()
      raf = requestAnimationFrame(follow)
    }
    const onDown = (e: PointerEvent) => e.pointerType === 'mouse' && setDown(true)
    const onUp = () => setDown(false)
    const onLeave = () => {
      visible = false
      setShown(false)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver)
    window.addEventListener('pointerdown', onDown, { passive: true })
    window.addEventListener('pointerup', onUp, { passive: true })
    root.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      root.removeAttribute('data-snap-cursor')
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      root.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  // Portalled to <body>, above everything, so nothing clips or covers it.
  return createPortal(
    <>
      <div
        ref={ringRef}
        className={styles.ring}
        data-snap-ring
        data-snapped={snapped}
        data-shown={shown}
        data-reduced={reduced}
        aria-hidden="true"
      />
      <div ref={dotRef} className={styles.dot} data-snap-dot data-down={down} data-shown={shown} aria-hidden="true">
        <span className={styles.dotInner} />
      </div>
    </>,
    document.body,
  )
}
