/** Index of the photo after `current`, wrapping back to the first. */
export function nextPhotoIndex(current: number, count: number): number {
  return count <= 1 ? 0 : (current + 1) % count
}
