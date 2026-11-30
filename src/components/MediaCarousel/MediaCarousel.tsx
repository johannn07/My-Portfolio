import { useEffect, useRef, useState } from 'react'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { asset } from '../../lib/asset'
import type { Media } from '../../lib/content'
import styles from './MediaCarousel.module.css'

/** Swipeable media strip (scroll-snap) with arrows and dots. Videos pause when swiped away. */
export function MediaCarousel({ items, label }: { items: Media[]; label: string }) {
  const track = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  // Track which slide is mostly in view.
  useEffect(() => {
    const el = track.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          setActive(Number((e.target as HTMLElement).dataset.slide))
        }
      },
      { root: el, threshold: 0.6 },
    )
    el.querySelectorAll('[data-slide]').forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [items])

  // Pause any video that isn't the active slide.
  useEffect(() => {
    track.current?.querySelectorAll('video').forEach((v) => {
      if (Number(v.closest<HTMLElement>('[data-slide]')?.dataset.slide) !== active) v.pause()
    })
  }, [active])

  const goTo = (i: number) => {
    const el = track.current
    const slide = el?.querySelector<HTMLElement>(`[data-slide="${i}"]`)
    if (!el || !slide) return
    el.scrollTo({ left: slide.offsetLeft - el.offsetLeft, behavior: 'smooth' })
    setActive(i)
  }

  return (
    <div className={styles.carousel} role="region" aria-label={label} aria-roledescription="carousel">
      <div
        ref={track}
        className={styles.track}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') goTo(Math.min(active + 1, items.length - 1))
          if (e.key === 'ArrowLeft') goTo(Math.max(active - 1, 0))
        }}
      >
        {items.map((m, i) => (
          <div
            key={m.src}
            className={styles.slide}
            data-slide={i}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${items.length}`}
          >
            {m.kind === 'video' ? (
              <video
                src={asset(m.src)}
                poster={asset(m.poster)}
                controls
                playsInline
                preload="none"
                aria-label={m.label}
                className={styles.media}
              />
            ) : (
              <img
                src={asset(m.src)}
                alt={m.label}
                width={1600}
                height={900}
                loading={i === 0 ? 'eager' : 'lazy'}
                decoding="async"
                className={styles.media}
              />
            )}
          </div>
        ))}
      </div>

      {items.length > 1 && (
        <div className={styles.controls}>
          <button
            type="button"
            className={styles.arrow}
            onClick={() => goTo(active - 1)}
            disabled={active === 0}
            aria-label="Previous slide"
          >
            <FiChevronLeft aria-hidden="true" />
          </button>
          <div className={styles.dots}>
            {items.map((m, i) => (
              <button
                key={m.src}
                type="button"
                className={styles.dot}
                aria-label={`Show slide ${i + 1} of ${items.length}`}
                aria-current={i === active ? 'true' : undefined}
                onClick={() => goTo(i)}
              />
            ))}
          </div>
          <button
            type="button"
            className={styles.arrow}
            onClick={() => goTo(active + 1)}
            disabled={active === items.length - 1}
            aria-label="Next slide"
          >
            <FiChevronRight aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  )
}
