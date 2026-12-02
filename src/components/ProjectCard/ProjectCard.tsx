import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { FiArrowUpRight } from 'react-icons/fi'
import { asset } from '../../lib/asset'
import { IMAGE_MS, spotlightMs } from '../../lib/content'
import { linkClick, projectPath } from '../../lib/router'
import type { Project } from '../../content/types'
import styles from './ProjectCard.module.css'

type Props = {
  project: Project
  wide?: boolean
  /** In the spotlight (the centred card of the Projects carousel). */
  active?: boolean
  /** Allowed to move: on screen, not paused, no reduced motion. */
  playing?: boolean
  /** How long this card needs in the spotlight (ms), so the carousel can wait for it. */
  onDuration?: (ms: number) => void
}

const saveData = () =>
  typeof navigator !== 'undefined' && Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData)

/**
 * Compact card: media, title and role. The whole card opens the project's page.
 * In the spotlight the media plays: a trailer runs muted from the start, otherwise the
 * screenshots crossfade one at a time. Out of the spotlight it rests on the cover.
 */
export function ProjectCard({ project: p, wide = false, active = false, playing = false, onDuration }: Props) {
  const to = projectPath(p.slug)
  const n = p.images.length
  const [videoFailed, setVideoFailed] = useState(false)
  const videoMode = Boolean(p.video) && !videoFailed && !saveData()

  const [index, setIndex] = useState(0)
  const [reached, setReached] = useState(0) // highest screenshot mounted so far (they stay mounted)
  const [videoMounted, setVideoMounted] = useState(false)
  const [videoReady, setVideoReady] = useState(false)
  const [wasActive, setWasActive] = useState(active)
  const videoRef = useRef<HTMLVideoElement>(null)

  // Adjust state while rendering (no extra effect pass): leaving the spotlight resets to the
  // cover; the next screenshot is mounted ahead of time so the crossfade never shows a gap;
  // the trailer is only mounted (and downloaded) the first time it should play.
  if (active !== wasActive) {
    setWasActive(active)
    if (!active) setIndex(0)
  }
  const upcoming = active && !videoMode ? Math.min(n - 1, index + 1) : index
  if (upcoming > reached) setReached(upcoming)
  if (videoMode && active && playing && !videoMounted) setVideoMounted(true)

  // Screenshots: one at a time while playing.
  useEffect(() => {
    if (!active || !playing || videoMode || n < 2) return
    const t = setInterval(() => setIndex((i) => (i + 1) % n), IMAGE_MS)
    return () => clearInterval(t)
  }, [active, playing, videoMode, n])

  // Trailer: play from the start in the spotlight; pause when paused or moved on.
  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    if (active && playing) {
      v.play()?.catch(() => setVideoFailed(true)) // e.g. autoplay blocked → screenshots instead
    } else {
      v.pause()
      if (!active) v.currentTime = 0
    }
  }, [active, playing, videoMounted])

  useEffect(() => {
    if (!videoMode) onDuration?.(spotlightMs({ images: p.images }))
  }, [videoMode, p.images, onDuration])

  return (
    <article className={`${styles.card} ${wide ? styles.wide : ''}`}>
      <a href={to} onClick={linkClick(to)} className={styles.link}>
        <div className={styles.media}>
          {p.images.slice(0, reached + 1).map((src, i) => (
            <img
              key={src}
              src={asset(src)}
              alt={i === index ? `Screenshot of ${p.title}` : ''}
              aria-hidden={i === index ? undefined : true}
              width={1600}
              height={1000}
              loading="lazy"
              decoding="async"
              className={styles.cover}
              data-current={i === index}
            />
          ))}
          {videoMounted && p.video && (
            <video
              ref={videoRef}
              src={asset(p.video)}
              className={styles.video}
              data-ready={videoReady && active}
              muted
              loop
              playsInline
              preload="auto"
              aria-hidden="true"
              onPlaying={() => setVideoReady(true)}
              onLoadedMetadata={(e) => {
                const d = e.currentTarget.duration
                if (Number.isFinite(d) && d > 0) onDuration?.(Math.round(d * 1000))
              }}
              onError={() => setVideoFailed(true)}
            />
          )}
          {active && !videoMode && n > 1 && (
            <span className={styles.segments} aria-hidden="true" style={{ '--image-ms': `${IMAGE_MS}ms` } as CSSProperties}>
              {p.images.map((src, i) => (
                <span
                  key={src}
                  className={styles.segment}
                  data-state={i < index ? 'done' : i === index ? 'current' : 'next'}
                  data-running={i === index && playing}
                />
              ))}
            </span>
          )}
        </div>
        <div className={styles.body}>
          <div className={styles.text}>
            <h3 className={styles.title}>{p.title}</h3>
            <span className={styles.role}>{p.role}</span>
          </div>
          <span className={styles.arrow} aria-hidden="true">
            <FiArrowUpRight />
          </span>
        </div>
      </a>
    </article>
  )
}
