/** Index of the photo after `current`, wrapping back to the first. */
export function nextPhotoIndex(current: number, count: number): number {
  return count <= 1 ? 0 : (current + 1) % count
}

/** Smaller copies made for every profile photo, so phones don't download the 1500px original. */
export const PHOTO_WIDTHS = [480, 800, 1200] as const

/** 'profile/me.webp' → 'profile/me-480.webp' */
export function photoVariant(src: string, width: number): string {
  return src.replace(/(\.\w+)$/, `-${width}$1`)
}

/** A `srcset` listing every variant; `url` turns a public/ path into a real URL (e.g. `asset`). */
export function photoSrcSet(src: string, url: (path: string) => string): string {
  return PHOTO_WIDTHS.map((w) => `${url(photoVariant(src, w))} ${w}w`).join(', ')
}
