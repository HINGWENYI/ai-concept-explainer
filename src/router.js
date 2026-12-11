import { site } from './data/site.js'

export const navItems = site.nav

const pageIds = new Set(navItems.map((item) => item.id))

export function hrefFor(pageId) {
  return `#/${pageId}`
}

export function parseRoute(hash) {
  const raw = (hash || '').replace(/^#\/?/, '')
  const [pathPart, sectionPart = ''] = raw.split('#')
  const [page, ...rest] = pathPart.split('/')
  return {
    page: pageIds.has(page) ? page : 'home',
    param: rest.join('/') || null,
    section: sectionPart ? decodeURIComponent(sectionPart) : null,
  }
}
