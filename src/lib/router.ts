import { useSyncExternalStore, type MouseEvent } from 'react'

/** A tiny History-API router: the home page and one page per project. */
export type Route = { name: 'home' } | { name: 'project'; slug: string }

const BASE = import.meta.env.BASE_URL // '/My-Portfolio/'
const NAV_EVENT = 'app:navigate'

export function parseRoute(pathname: string, base: string = BASE): Route {
  const rest = (pathname + '/').startsWith(base) ? pathname.slice(base.length) : pathname.replace(/^\/+/, '')
  const m = rest.match(/^projects\/([a-z0-9-]+)\/?$/)
  return m ? { name: 'project', slug: m[1] } : { name: 'home' }
}

export const projectPath = (slug: string) => `${BASE}projects/${slug}`
export const homeHref = (sectionId?: string) => (sectionId ? `${BASE}#${sectionId}` : BASE)

/** Push a new URL and tell the app to re-render. */
export function navigate(to: string): void {
  window.history.pushState(null, '', to)
  window.dispatchEvent(new Event(NAV_EVENT))
  if (!to.includes('#')) window.scrollTo({ top: 0, behavior: 'instant' })
}

/** onClick for <a> tags that should navigate in-app (plain left clicks only). */
export function linkClick(to: string) {
  return (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    navigate(to)
  }
}

function subscribe(cb: () => void) {
  window.addEventListener('popstate', cb)
  window.addEventListener(NAV_EVENT, cb)
  return () => {
    window.removeEventListener('popstate', cb)
    window.removeEventListener(NAV_EVENT, cb)
  }
}

const getPath = () => window.location.pathname

export function useRoute(): Route {
  const path = useSyncExternalStore(subscribe, getPath, getPath)
  return parseRoute(path)
}
