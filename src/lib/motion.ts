/** How far down the page we are, 0 (top) to 1 (bottom). */
export function scrollProgress(scrollY: number, scrollHeight: number, viewportHeight: number): number {
  const max = scrollHeight - viewportHeight
  if (max <= 0) return 0
  return Math.min(1, Math.max(0, scrollY / max))
}

/** Index of the last section whose top is at or above `y` (-1 if none). */
export function sectionIndexAt(y: number, tops: number[]): number {
  let index = -1
  for (let i = 0; i < tops.length; i++) if (y >= tops[i]) index = i
  return tops.length ? Math.max(index, 0) : -1
}

/** Keep a looping marquee offset inside (-width, 0]. */
export function wrapOffset(offset: number, width: number): number {
  if (width <= 0) return 0
  const r = offset % width
  return r > 0 ? r - width : r === 0 ? 0 : r
}

/** A stable "random-looking" tilt in degrees, between -2 and 2, for item `i`. */
export function tiltFor(i: number): number {
  // ×40 mod 9 steps by 4, so neighbours get scattered tilts (0, 4, 8, 3, 7, …).
  return (((i * 40) % 9) - 4) / 2
}

/** Sticky `top` for a section: short ones pin under the header; tall ones pin once their bottom reaches the screen bottom. */
export function stickyTop(headerH: number, viewportH: number, sectionH: number): number {
  return Math.min(headerH, viewportH - sectionH)
}
