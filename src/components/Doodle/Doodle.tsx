import styles from './Doodle.module.css'

// Hand-drawn style strokes. Each path uses pathLength=1 so CSS can "draw" it
// by animating stroke-dashoffset from 1 to 0 once it scrolls into view.
const SHAPES = {
  underline: {
    viewBox: '0 0 120 14',
    paths: ['M3 9 C 22 3, 38 12, 58 7 S 96 3, 117 8'],
  },
  circle: {
    viewBox: '0 0 140 56',
    paths: ['M74 6 C 112 4, 136 14, 134 28 C 132 44, 96 52, 62 50 C 26 48, 4 40, 6 26 C 8 12, 36 5, 70 5 C 92 5, 110 9, 120 15'],
  },
  arrow: {
    viewBox: '0 0 50 50',
    paths: ['M6 46 C 6 28, 20 14, 40 8', 'M29 5 L 41 7 L 37 19'],
  },
} as const

export type DoodleKind = keyof typeof SHAPES

/** A decorative teal doodle that draws itself when scrolled into view. Position it with `className`. */
export function Doodle({ kind, className = '', delay = 0 }: { kind: DoodleKind; className?: string; delay?: number }) {
  const shape = SHAPES[kind]
  return (
    <svg
      viewBox={shape.viewBox}
      preserveAspectRatio="none"
      aria-hidden="true"
      data-draw
      className={`${styles.doodle} ${styles[kind]} ${className}`}
      style={{ ['--draw-delay' as string]: `${delay}ms` }}
    >
      {shape.paths.map((d, i) => (
        <path key={d} d={d} pathLength={1} style={{ ['--seg' as string]: i }} />
      ))}
    </svg>
  )
}
