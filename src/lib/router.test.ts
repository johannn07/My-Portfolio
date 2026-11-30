import { describe, expect, it } from 'vitest'
import { homeHref, parseRoute, projectPath } from './router'

describe('parseRoute', () => {
  it('reads the home page', () => {
    expect(parseRoute('/My-Portfolio/')).toEqual({ name: 'home' })
    expect(parseRoute('/My-Portfolio')).toEqual({ name: 'home' })
  })

  it('reads a project page, with or without a trailing slash', () => {
    expect(parseRoute('/My-Portfolio/projects/chroma')).toEqual({ name: 'project', slug: 'chroma' })
    expect(parseRoute('/My-Portfolio/projects/chroma/')).toEqual({ name: 'project', slug: 'chroma' })
  })

  it('falls back to home for anything else', () => {
    expect(parseRoute('/My-Portfolio/nope')).toEqual({ name: 'home' })
  })
})

describe('links', () => {
  it('builds project and home-section hrefs under the base path', () => {
    expect(projectPath('launchup')).toBe('/My-Portfolio/projects/launchup')
    expect(homeHref('contact')).toBe('/My-Portfolio/#contact')
    expect(homeHref()).toBe('/My-Portfolio/')
  })
})
