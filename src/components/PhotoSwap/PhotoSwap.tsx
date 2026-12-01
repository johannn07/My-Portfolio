import { useState } from 'react'
import { FiRefreshCw } from 'react-icons/fi'
import { asset } from '../../lib/asset'
import { nextPhotoIndex } from '../../lib/photos'
import type { Photo } from '../../content/types'
import styles from './PhotoSwap.module.css'

/** Profile photo that cycles through `photos` on click, with a playful caption. */
export function PhotoSwap({ photos }: { photos: Photo[] }) {
  const [{ index, prev }, setView] = useState<{ index: number; prev: number | null }>({ index: 0, prev: null })
  const current = photos[index]
  const next = photos[nextPhotoIndex(index, photos.length)]
  const swap = () => setView(({ index: i }) => ({ index: nextPhotoIndex(i, photos.length), prev: i }))

  // All photos stay mounted so a swap is instant: the new one opens as a growing
  // circle on top while the previous one sinks back underneath.
  // Only the current photo is exposed to assistive tech.
  const frame = (
    <span className={styles.frame}>
      {photos.map((p, i) => (
        <img
          key={p.src}
          src={asset(p.src)}
          alt={i === index ? p.alt : ''}
          aria-hidden={i === index ? undefined : true}
          width={600}
          height={600}
          className={styles.photo}
          data-state={i === index ? (prev === null ? 'current' : 'entering') : i === prev ? 'leaving' : 'hidden'}
          fetchPriority={i === 0 ? 'high' : 'low'}
        />
      ))}
    </span>
  )

  if (photos.length <= 1) {
    return (
      <figure className={styles.figure}>
        {frame}
      </figure>
    )
  }

  return (
    <figure className={styles.figure}>
      <button
        type="button"
        className={styles.button}
        onClick={swap}
        aria-label={`${current.alt}. Show next photo: ${next.label}`}
      >
        {frame}
      </button>
      <figcaption className={styles.caption} aria-live="polite">
        <FiRefreshCw aria-hidden="true" className={styles.captionIcon} />
        <span key={current.label} className={styles.captionText}>
          {current.label}
        </span>
      </figcaption>
    </figure>
  )
}
