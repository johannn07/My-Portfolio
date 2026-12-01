import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { cursorLabelFor, sparkBurst, stepParticles, trailPoints, type Particle, type Point } from '../../lib/cursor'
import styles from './CursorFX.module.css'

const FINE_POINTER = '(hover: hover) and (pointer: fine)'
const REDUCED = '(prefers-reduced-motion: reduce)'
const TRAIL_SPACING = 9 // px between trail pixels
const MAX_PARTICLES = 260
const PIXEL = 2 // snap to a 2px grid so everything reads as pixel art

function useMedia(query: string) {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia?.(query)
      mq?.addEventListener?.('change', onChange)
      return () => mq?.removeEventListener?.('change', onChange)
    },
    () => window.matchMedia?.(query).matches ?? false,
    () => false,
  )
}

/**
 * Cursor effects, mouse only: a teal pixel trail, a pixel-star burst on click, and a small
 * label ("View", "Download"…) beside the pointer over tagged elements (see lib/cursor.ts).
 * The normal pointer stays visible. Touch screens get nothing; with reduced motion only the
 * label remains, and it follows without easing.
 */
export function CursorFX() {
  const fine = useMedia(FINE_POINTER)
  const reduced = useMedia(REDUCED)
  return fine ? <CursorLayer reduced={reduced} /> : null
}

function CursorLayer({ reduced }: { reduced: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const labelRef = useRef<HTMLDivElement>(null)
  const [label, setLabel] = useState<string | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current!
    const labelEl = labelRef.current!
    const ctx = canvas.getContext('2d')
    let particles: Particle[] = []
    let last: Point | null = null
    const target = { x: -100, y: -100 }
    const shown = { x: -100, y: -100 }
    let raf = 0
    let prevT = 0

    // Theme-aware colours, re-read when the theme flips.
    let colors = ['#0b7a75', '#3ccfbe']
    const readColors = () => {
      const cs = getComputedStyle(document.documentElement)
      colors = [cs.getPropertyValue('--accent').trim() || colors[0], cs.getPropertyValue('--accent-hover').trim() || colors[1]]
    }
    readColors()
    const themeWatch = new MutationObserver(readColors)
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(innerWidth * dpr)
      canvas.height = Math.round(innerHeight * dpr)
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    const draw = () => {
      if (!ctx) return
      ctx.clearRect(0, 0, innerWidth, innerHeight)
      for (const p of particles) {
        ctx.globalAlpha = 1 - p.age / p.life
        ctx.fillStyle = p.star ? colors[1] : colors[0]
        const x = Math.round(p.x / PIXEL) * PIXEL
        const y = Math.round(p.y / PIXEL) * PIXEL
        const s = p.size
        if (p.star) {
          // Plus-shaped pixel star: a vertical and a horizontal bar.
          ctx.fillRect(x - s / 2, y - s * 1.5, s, s * 3)
          ctx.fillRect(x - s * 1.5, y - s / 2, s * 3, s)
        } else {
          ctx.fillRect(x - s / 2, y - s / 2, s, s)
        }
      }
      ctx.globalAlpha = 1
    }

    // One rAF loop, running only while there are particles or the label is still catching up.
    const frame = (t: number) => {
      const dt = prevT ? Math.min(t - prevT, 50) : 16
      prevT = t
      particles = stepParticles(particles, dt)
      draw()
      const k = reduced ? 1 : 1 - 0.7 ** (dt / 16)
      shown.x += (target.x - shown.x) * k
      shown.y += (target.y - shown.y) * k
      labelEl.style.transform = `translate3d(${shown.x}px, ${shown.y}px, 0)`
      const settled = Math.abs(target.x - shown.x) < 0.3 && Math.abs(target.y - shown.y) < 0.3
      if (particles.length || !settled) {
        raf = requestAnimationFrame(frame)
      } else {
        raf = 0
        prevT = 0
      }
    }
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame)
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const here = { x: e.clientX, y: e.clientY }
      target.x = here.x
      target.y = here.y
      if (!reduced) {
        const from = last ?? here
        const points = trailPoints(from, here, TRAIL_SPACING)
        for (const pt of points) {
          particles.push({
            ...pt,
            vx: (Math.random() - 0.5) * 0.02,
            vy: 0.012 + Math.random() * 0.02, // trail pixels drift down like dust
            age: 0,
            life: 360 + Math.random() * 160,
            size: Math.random() > 0.5 ? 4 : 6,
          })
        }
        if (particles.length > MAX_PARTICLES) particles = particles.slice(-MAX_PARTICLES)
        if (!last) last = here
        else if (points.length) last = points[points.length - 1]
      }
      kick()
    }
    const onOver = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse') return
      // Duck-typed: `instanceof Element` fails for nodes from another realm (iframes, test DOMs).
      const t = e.target as Element | null
      setLabel(cursorLabelFor(t && typeof t.closest === 'function' ? t : null))
    }
    const onDown = (e: PointerEvent) => {
      if (reduced || e.pointerType !== 'mouse' || e.button !== 0) return
      particles.push(...sparkBurst(e.clientX, e.clientY, 10))
      kick()
    }
    const onLeave = () => {
      setLabel(null)
      last = null
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver)
    window.addEventListener('pointerdown', onDown, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(raf)
      themeWatch.disconnect()
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      window.removeEventListener('pointerdown', onDown)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('resize', resize)
    }
  }, [reduced])

  return (
    <>
      <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
      <div ref={labelRef} className={styles.label} data-cursor-label data-visible={label !== null} aria-hidden="true">
        <span className={styles.pill}>{label}</span>
      </div>
    </>
  )
}
