import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { site } from './data/site.js'
import { parseRoute } from './router.js'
import { SiteHeader, SiteFooter } from './components/SiteChrome.jsx'
import HomePage from './pages/HomePage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import WorldPage from './pages/WorldPage.jsx'
import CharactersPage from './pages/CharactersPage.jsx'
import EpisodesPage from './pages/EpisodesPage.jsx'
import MerchandisePage from './pages/MerchandisePage.jsx'
import InfoPage from './pages/InfoPage.jsx'

const pages = {
  home: HomePage,
  about: AboutPage,
  world: WorldPage,
  characters: CharactersPage,
  episodes: EpisodesPage,
  merchandise: MerchandisePage,
  info: InfoPage,
}

const pageTitles = {
  home: 'Science Ninja Team Gatchaman — OVA & Film Series',
  about: `About the Anime · ${site.shortTitle}`,
  world: `Story & World · ${site.shortTitle}`,
  characters: `Characters · ${site.shortTitle}`,
  episodes: `OVA & Movie Guide · ${site.shortTitle}`,
  merchandise: `Merchandise & Publications · ${site.shortTitle}`,
  info: `Information & Utilities · ${site.shortTitle}`,
}

function readRoute() {
  return parseRoute(window.location.hash)
}

function targetId(route) {
  return route.section || route.param
}

function prefersReducedMotion() {
  return (
    document.documentElement.dataset.motion === 'reduced' ||
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  )
}

function scrollToId(id, smooth) {
  if (!id) return
  document.getElementById(id)?.scrollIntoView({
    behavior: smooth ? 'smooth' : 'auto',
    block: 'start',
  })
}

function App() {
  const [route, setRoute] = useState(readRoute)
  const previousPage = useRef(route.page)
  const isInitial = useRef(true)

  useEffect(() => {
    function onHashChange() {
      setRoute(readRoute())
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useLayoutEffect(() => {
    document.title = pageTitles[route.page] || pageTitles.home
    const pageChanged = previousPage.current !== route.page
    const id = targetId(route)

    if (pageChanged) {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }

    if (id) {
      const smooth = !isInitial.current && !prefersReducedMotion() && !pageChanged
      window.requestAnimationFrame(() => scrollToId(id, smooth))
    }

    isInitial.current = false
    previousPage.current = route.page
  }, [route])

  useEffect(() => {
    const motion = window.localStorage.getItem('gatchaman-motion')
    const contrast = window.localStorage.getItem('gatchaman-contrast')
    const lang = window.localStorage.getItem('gatchaman-lang')
    if (motion === 'reduced') document.documentElement.dataset.motion = 'reduced'
    if (contrast === 'high') document.documentElement.dataset.contrast = 'high'
    if (lang) document.documentElement.lang = lang
  }, [])

  const Page = pages[route.page] || HomePage

  return (
    <>
      <SiteHeader current={route.page} />
      <main id="main-content" tabIndex={-1}>
        <Page key={route.page} />
      </main>
      <SiteFooter />
    </>
  )
}

export default App
