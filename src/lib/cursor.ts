// Pure helpers behind the cursor effects (components/CursorFX). Units: CSS px and ms.

export type Point = { x: number; y: number }

/** One pixel of the trail or of a click burst. Velocities are px/ms. `star` draws a plus-shaped pixel star. */
export type Particle = { x: number; y: number; vx: number; vy: number; age: number; life: number; size: number; star?: boolean }

/**
 * The word shown beside the pointer over `el`: the nearest `data-cursor` value,
 * or "Download" for download links. An empty `data-cursor=""` switches it off for a subtree.
 */
export function cursorLabelFor(el: Element | null): string | null {
  const tagged = el?.closest('[data-cursor]')
  if (tagged) return tagged.getAttribute('data-cursor') || null
  if (el?.closest('a[download]')) return 'Download'
  return null
}

/** Points every `spacing` px from `from` (exclusive) towards `to`, so a fast flick still leaves a solid trail. */
export function trailPoints(from: Point, to: Point, spacing: number): Point[] {
  const dist = Math.hypot(to.x - from.x, to.y - from.y)
  const steps = Math.floor(dist / spacing)
  const out: Point[] = []
  for (let i = 1; i <= steps; i++) {
    const t = (i * spacing) / dist
    out.push({ x: from.x + (to.x - from.x) * t, y: from.y + (to.y - from.y) * t })
  }
  return out
}

/** `count` pixels flying out of a click, evenly spread around the circle with a little jitter. */
export function sparkBurst(x: number, y: number, count: number, rand: () => number = Math.random): Particle[] {
  return Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * Math.PI * 2 + (rand() - 0.5) * 0.5
    const speed = 0.14 + rand() * 0.12
    const star = rand() > 0.55
    return { x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 0.05, age: 0, life: 520 + rand() * 200, size: star ? 3 : 4, star }
  })
}

const GRAVITY = 0.0005 // px/ms² — just enough for the burst to arc down
const DRAG = 0.985 // velocity kept per 16 ms

/** Advance every particle by `dt` ms and drop the ones that have lived out their life. */
export function stepParticles(ps: Particle[], dt: number): Particle[] {
  const drag = DRAG ** (dt / 16)
  const out: Particle[] = []
  for (const p of ps) {
    const age = p.age + dt
    if (age >= p.life) continue
    out.push({
      ...p,
      x: p.x + p.vx * dt,
      y: p.y + p.vy * dt,
      vx: p.vx * drag,
      vy: (p.vy + GRAVITY * dt) * drag,
      age,
    })
  }
  return out
}

export type TargetKind = 'text' | 'link' | 'default'

const TEXT_FIELD = 'input:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]), textarea, select, [contenteditable="true"]'
/** Anything clickable — what the snap cursor wraps. */
export const CLICKABLE = 'a[href], button, [role="button"], summary, label, [data-cursor]'

/** What the pointer is over: a text field, something clickable, or neither. */
export function targetKind(el: Element | null): TargetKind {
  if (!el || typeof el.closest !== 'function') return 'default'
  if (el.closest(TEXT_FIELD)) return 'text'
  if (el.closest(CLICKABLE)) return 'link'
  return 'default'
}
