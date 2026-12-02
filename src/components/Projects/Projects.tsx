import { useCallback, useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { FiPause, FiPlay } from 'react-icons/fi'
import { projects } from '../../content/projects'
import { skipTabOrder } from '../../lib/a11y'
import { sortProjects, spotlightMs } from '../../lib/content'
import { ProjectCard } from '../ProjectCard/ProjectCard'
import { Section } from '../Section/Section'
import styles from './Projects.module.css'

const SLIDE_MS = 650

type SlideState = 'current' | 'prev' | 'next' | 'off'

/**
 * One project at a time, ~3/4 of the width, with the neighbours peeking in at the sides.
 * The centred card plays its media (trailer, or its screenshots one by one) and stays until that
 * has run once (see `spotlightMs`), then the carousel moves on and loops.
 * Pauses on hover/focus, when off-screen, or via the pause button (which also stops the media).
 * Clones of the last/first project sit at either end so the loop always moves forward.
 */
export function Projects() {
  const list = sortProjects(projects)
  const n = list.length
  // Extended track: [clone of last, ...projects, clone of first]; real projects live at 1..n.
  const slides = [list[n - 1], ...list, list[0]]
  const [pos, setPos] = useState(1)
  const [animate, setAnimate] = useState(true)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [userPaused, setUserPaused] = useState(false)
  // Off-screen until the observer says otherwise, so nothing plays (or downloads) early.
  // Without IntersectionObserver there's no way to tell, so assume it's visible.
  const [onScreen, setOnScreen] = useState(() => typeof IntersectionObserver === 'undefined')
  // Spotlight time per project, as reported by its card (e.g. the trailer's real length).
  const [durations, setDurations] = useState<Record<string, number>>({})
  const region = useRef<HTMLDivElement>(null)
  const reduced = typeof window !== 'undefined' && (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false)

  const index = (pos - 1 + n) % n // which real project is showing
  const paused = hovered || focused || userPaused || !onScreen || reduced
  const mediaPlaying = !userPaused && onScreen && !reduced // hover only holds the carousel, not the media
  const msFor = (p: (typeof list)[number]) => durations[p.slug] ?? spotlightMs(p)
  const currentMs = msFor(list[index])
  const reportDuration = useCallback(
    (slug: string, ms: number) => setDurations((d) => (d[slug] === ms ? d : { ...d, [slug]: ms })),
    [],
  )

  // Move to a position; if it's a clone, silently snap to its real twin once the slide finishes.
  const moveTo = useCallback((next: number) => {
    setAnimate(true)
    setPos(next)
  }, [])
  const advance = useCallback(() => setPos((p) => (p >= n + 1 ? 1 : p) + 1), [n])
  const goBack = useCallback(() => setPos((p) => (p <= 0 ? n : p) - 1), [n])

  useEffect(() => {
    if (pos !== 0 && pos !== n + 1) return
    const t = setTimeout(() => {
      setAnimate(false)
      setPos(pos === 0 ? n : 1)
    }, SLIDE_MS)
    return () => clearTimeout(t)
  }, [pos, n])

  // Re-enable the transition on the frame after an instant snap.
  useEffect(() => {
    if (animate) return
    const raf = requestAnimationFrame(() => setAnimate(true))
    return () => cancelAnimationFrame(raf)
  }, [animate])

  // One timer per slide: restarts whenever the slide changes (including a dot click),
  // so every project gets its full time in the spotlight. Clone positions are skipped —
  // they snap to their real twin first.
  useEffect(() => {
    if (paused || pos === 0 || pos === n + 1) return
    const t = setTimeout(() => {
      setAnimate(true)
      advance()
    }, currentMs)
    return () => clearTimeout(t)
  }, [paused, advance, pos, n, currentMs])

  useEffect(() => {
    const el = region.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // Word beside the pointer (CursorFX): open the centred card, or slide to a peeking one.
  const CURSOR: Record<SlideState, string | undefined> = { current: 'View', next: 'Next', prev: 'Back', off: undefined }

  const stateOf = (k: number): SlideState =>
    k === pos ? 'current' : k === pos - 1 ? 'prev' : k === pos + 1 ? 'next' : 'off'

  // Clicking a peeking neighbour brings it to the centre instead of opening it.
  const onPeekClick = (state: SlideState) => (e: MouseEvent) => {
    if (state === 'current') return
    e.preventDefault()
    e.stopPropagation()
    setAnimate(true)
    if (state === 'next') advance()
    if (state === 'prev') goBack()
  }

  return (
    <Section id="projects" intro="Things I’ve built — each one gets the spotlight for a few seconds. Open one for the full story.">
      <div
        ref={region}
        className={styles.carousel}
        role="region"
        aria-label="Featured projects"
        aria-roledescription="carousel"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setFocused(true)}
        onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setFocused(false)}
        data-reveal
      >
        <div className={styles.viewport}>
          <div
            className={styles.track}
            style={{ '--pos': pos } as CSSProperties}
            data-animate={animate}
            aria-live={paused ? 'polite' : 'off'}
          >
            {slides.map((p, k) => {
              const clone = k === 0 || k === n + 1
              const state = stateOf(k)
              return clone ? (
                <div key={`clone-${k}`} className={styles.slide} data-slide-state={state} data-cursor={CURSOR[state]} data-clone aria-hidden="true" ref={skipTabOrder} onClickCapture={onPeekClick(state)}>
                  <ProjectCard project={p} wide />
                </div>
              ) : (
                <div
                  key={p.slug}
                  className={styles.slide}
                  data-slide-state={state}
                  data-cursor={CURSOR[state]}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${k} of ${n}`}
                  onClickCapture={onPeekClick(state)}
                >
                  <ProjectCard
                    project={p}
                    wide
                    active={state === 'current'}
                    playing={state === 'current' && mediaPlaying}
                    onDuration={(ms) => reportDuration(p.slug, ms)}
                  />
                </div>
              )
            })}
          </div>
        </div>

        <div className={styles.controls}>
          <button
            type="button"
            className={styles.pause}
            onClick={() => setUserPaused((v) => !v)}
            aria-label={userPaused ? 'Play slideshow' : 'Pause slideshow'}
          >
            {userPaused ? <FiPlay aria-hidden="true" /> : <FiPause aria-hidden="true" />}
          </button>
          <div className={styles.dots}>
            {list.map((p, i) => (
              <button
                key={p.slug}
                type="button"
                className={styles.dot}
                aria-label={`Show project ${i + 1} of ${n}: ${p.title}`}
                aria-current={i === index ? 'true' : undefined}
                onClick={() => moveTo(i + 1)}
              >
                {/* Fills up while this project is showing, as a countdown to the next. */}
                <span
                  className={styles.dotFill}
                  data-running={i === index && !paused}
                  key={`${pos}-${paused}`}
                  style={{ '--spotlight-ms': `${msFor(p)}ms` } as CSSProperties}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}
