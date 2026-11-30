import { useEffect, useRef } from 'react'
import { wrapOffset } from '../../lib/motion'
import styles from './Ticker.module.css'

const IDLE_SPEED = 0.4 // px per frame while the page is still
const SCROLL_BOOST = 0.06 // extra px per frame for each px scrolled (kept gentle)
const MAX_SPEED = 3 // px per frame, however fast you scroll

/**
 * A looping word band. It drifts slowly, speeds up with scroll speed, and flips
 * direction when you scroll back up. Only animates while on screen.
 */
export function Ticker({ words, reverse = false }: { words: string[]; reverse?: boolean }) {
  const band = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = band.current
    const tr = track.current
    if (!el || !tr) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    if (typeof IntersectionObserver === 'undefined') return

    const base = reverse ? -1 : 1
    let offset = 0
    let dir = 1
    let boost = 0
    let lastY = window.scrollY
    let raf = 0
    let visible = false

    const tick = () => {
      const y = window.scrollY
      const dy = y - lastY
      lastY = y
      if (dy !== 0) dir = dy > 0 ? 1 : -1
      boost = boost * 0.9 + Math.abs(dy) * SCROLL_BOOST // ease back to idle speed
      offset = wrapOffset(offset - base * dir * Math.min(MAX_SPEED, IDLE_SPEED + boost), tr.scrollWidth / 2)
      tr.style.transform = `translate3d(${offset}px, 0, 0)`
      raf = visible ? requestAnimationFrame(tick) : 0
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && !raf) {
        lastY = window.scrollY
        raf = requestAnimationFrame(tick)
      }
    })
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [reverse])

  const run = (copy: number) =>
    words.map((w, i) => (
      <span key={`${copy}-${i}`} className={styles.item}>
        <span data-word>{w}</span>
        <span className={styles.star}>✦</span>
      </span>
    ))

  return (
    <div ref={band} className={styles.clip} aria-hidden="true" data-reverse={reverse}>
      <div className={styles.band}>
        <div ref={track} className={styles.track}>
          {run(0)}
          {run(1)}
        </div>
      </div>
    </div>
  )
}
