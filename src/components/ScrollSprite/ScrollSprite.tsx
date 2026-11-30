import { useEffect, useRef } from 'react'
import { scrollProgress, sectionIndexAt } from '../../lib/motion'
import styles from './ScrollSprite.module.css'

// A tiny original pixel character (10×10). Letters map to colours in PALETTE.
// K outline · C cap · S skin · T shirt · . empty
const HEAD = ['...KKKK...', '..KCCCCK..', '..KCCCCCKK', '..KSSKSK..', '..KSSSSK..', '...KKKK...', '..KTTTTK..', '..KTTTTK..']
const FRAMES = {
  runA: [...HEAD, '..KK..KK..', '.K......K.'],
  runB: [...HEAD, '...KKKK...', '...K..K...'],
  jump: [...HEAD.slice(0, 6), '.KKTTTTKK.', '..KTTTTK..', '..KKKKKK..', '..........'],
}
const PALETTE: Record<string, string> = { K: 'var(--sprite-ink)', C: 'var(--accent)', S: '#f1c27d', T: 'var(--accent-hover)' }

function Frame({ name, rows }: { name: keyof typeof FRAMES; rows: string[] }) {
  return (
    <g data-frame={name} className={styles[name]}>
      {rows.flatMap((row, y) =>
        [...row].map((ch, x) => (ch === '.' ? null : <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={PALETTE[ch]} />)),
      )}
    </g>
  )
}

/**
 * Scroll progress bar under the header with a pixel runner on it.
 * It runs while you scroll, faces the way you're going, and hops whenever you enter a new section.
 * Positions are written straight to CSS variables (no React re-render per frame).
 */
export function ScrollSprite() {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = root.current
    if (!el) return
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
    let lastY = window.scrollY
    let lastSection = -2
    let frame = 0
    let idle: ReturnType<typeof setTimeout> | undefined

    const update = () => {
      frame = 0
      const y = window.scrollY
      const doc = document.documentElement
      el.style.setProperty('--p', String(scrollProgress(y, doc.scrollHeight, window.innerHeight)))
      if (y !== lastY) el.dataset.dir = y > lastY ? 'right' : 'left'

      const tops = [...document.querySelectorAll<HTMLElement>('main [data-anchor]')].map(
        (s) => s.getBoundingClientRect().top + y - window.innerHeight * 0.4,
      )
      const section = sectionIndexAt(y, tops)
      if (lastSection !== -2 && section !== lastSection && !reduced) {
        el.dataset.jump = 'false'
        void el.offsetWidth // restart the hop animation
        el.dataset.jump = 'true'
      }
      lastSection = section
      lastY = y
    }

    const onScroll = () => {
      if (!reduced) el.dataset.running = 'true'
      clearTimeout(idle)
      idle = setTimeout(() => (el.dataset.running = 'false'), 140)
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
      clearTimeout(idle)
    }
  }, [])

  return (
    <div ref={root} className={styles.track} aria-hidden="true" data-dir="right" data-running="false">
      <span className={styles.fill} />
      <span className={styles.runner} onAnimationEnd={(e) => (e.currentTarget.parentElement!.dataset.jump = 'false')}>
        <svg viewBox="0 0 10 10" className={styles.sprite} shapeRendering="crispEdges">
          <Frame name="runA" rows={FRAMES.runA} />
          <Frame name="runB" rows={FRAMES.runB} />
          <Frame name="jump" rows={FRAMES.jump} />
        </svg>
      </span>
    </div>
  )
}
