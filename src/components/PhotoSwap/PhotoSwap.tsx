import { useState } from 'react'
import { FiRefreshCw } from 'react-icons/fi'
import { asset } from '../../lib/asset'
import { nextPhotoIndex, photoSrcSet, photoVariant } from '../../lib/photos'
import type { Photo } from '../../content/types'
import styles from './PhotoSwap.module.css'

/**
 * Profile photo that cycles through `photos` on click, with a playful caption.
 * `fill` makes it take its container's full width (the hero tile); `sizes` tells the browser
 * how wide it renders so it can pick the smallest copy from the srcset.
 */
export function PhotoSwap({ photos, fill = false, sizes = '19rem' }: { photos: Photo[]; fill?: boolean; sizes?: string }) {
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
          src={asset(photoVariant(p.src, 800))}
          srcSet={photoSrcSet(p.src, asset)}
          sizes={sizes}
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
      <figure className={`${styles.figure} ${fill ? styles.fill : ''}`}>
        {frame}
      </figure>
    )
  }

  return (
    <figure className={`${styles.figure} ${fill ? styles.fill : ''}`}>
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
