import { useEffect, useRef, useState } from 'react'
import { hrefFor } from '../router.js'
import { site } from '../data/site.js'
import { languages } from '../data/info.js'
import Logo from './Logo.jsx'
import { Icon } from './ui.jsx'

const preferences = [
  { key: 'motion', label: 'Reduce motion', value: 'reduced', storage: 'gatchaman-motion' },
  { key: 'contrast', label: 'High contrast', value: 'high', storage: 'gatchaman-contrast' },
]

function PreferenceToggles() {
  const [state, setState] = useState({ motion: false, contrast: false })

  useEffect(() => {
    setState({
      motion: window.localStorage.getItem('gatchaman-motion') === 'reduced',
      contrast: window.localStorage.getItem('gatchaman-contrast') === 'high',
    })
  }, [])

  function toggle(pref) {
    const next = !state[pref.key]
    setState((current) => ({ ...current, [pref.key]: next }))
    window.localStorage.setItem(pref.storage, next ? pref.value : '')
    document.documentElement.dataset[pref.key] = next ? pref.value : ''
  }

  return (
    <div className="prefs">
      {preferences.map((pref) => (
        <button
          key={pref.key}
          type="button"
          className="prefs__toggle"
          aria-pressed={state[pref.key]}
          onClick={() => toggle(pref)}
        >
          <span className="prefs__dot" aria-hidden="true" />
          <span className="prefs__label">{pref.label}</span>
        </button>
      ))}
    </div>
  )
}

function LanguageSelect({ compact = false }) {
  const [lang, setLang] = useState('en')

  useEffect(() => {
    const stored = window.localStorage.getItem('gatchaman-lang')
    if (stored) setLang(stored)
  }, [])

  function onChange(event) {
    setLang(event.target.value)
    window.localStorage.setItem('gatchaman-lang', event.target.value)
    document.documentElement.lang = event.target.value
  }

  return (
    <label className={`lang ${compact ? 'lang--compact' : ''}`.trim()}>
      <span className="visually-hidden">Language</span>
      <select value={lang} onChange={onChange} aria-label="Language selection">
        {languages.map((option) => (
          <option key={option.code} value={option.code}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  )
}

export function SiteHeader({ current }) {
  const [open, setOpen] = useState(false)
  const toggleRef = useRef(null)

  useEffect(() => {
    setOpen(false)
  }, [current])

  useEffect(() => {
    function onKey(event) {
      if (event.key === 'Escape' && open) {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    document.body.classList.toggle('nav-open', open)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.classList.remove('nav-open')
    }
  }, [open])

  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <div className="site-header__bar">
        <a className="site-header__brand" href={hrefFor('home')} aria-label="Gatchaman — Home">
          <Logo size={40} />
        </a>

        <nav
          id="primary-nav"
          className={`site-nav ${open ? 'site-nav--open' : ''}`.trim()}
          aria-label="Primary"
        >
          <ul>
            {site.nav.map((item) => (
              <li key={item.id}>
                <a
                  href={hrefFor(item.id)}
                  aria-current={current === item.id ? 'page' : undefined}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="site-nav__extra">
            <LanguageSelect compact />
            <a className="site-nav__info" href={hrefFor('info')} onClick={() => setOpen(false)}>
              Information & Utilities
            </a>
          </div>
        </nav>

        <div className="site-header__tools">
          <PreferenceToggles />
          <LanguageSelect />
          <button
            ref={toggleRef}
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="primary-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <Icon name={open ? 'close' : 'menu'} />
            <span>{open ? 'Close' : 'Menu'}</span>
          </button>
        </div>
      </div>
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer className="site-footer" id="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <Logo size={36} />
          <p>{site.tagline}</p>
          <p className="site-footer__note">{site.edition}</p>
        </div>

        <nav className="site-footer__col" aria-label="Footer navigation">
          <h2>Explore</h2>
          <ul>
            {site.nav.map((item) => (
              <li key={item.id}>
                <a href={hrefFor(item.id)}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="site-footer__col" aria-label="Official channels">
          <h2>Official channels</h2>
          <ul>
            {site.social.map((item) => (
              <li key={item.label}>
                <a href={item.url} target="_blank" rel="noopener noreferrer">
                  {item.label}
                </a>
              </li>
            ))}
            {site.streaming.map((item) => (
              <li key={item.label}>
                <a href={item.url} target="_blank" rel="noopener noreferrer">
                  {item.label} — {item.region}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="site-footer__col" aria-label="Information and legal">
          <h2>Information</h2>
          <ul>
            {site.footerLegal.map((item) => (
              <li key={item.id}>
                <a href={`${hrefFor('info')}#${item.id}`}>{item.label}</a>
              </li>
            ))}
            <li>
              <a href={`${hrefFor('info')}#contact`}>Contact</a>
            </li>
            <li>
              <a href={`${hrefFor('info')}#accessibility`}>Accessibility</a>
            </li>
            <li>
              <a href={`${hrefFor('info')}#copyright`}>Copyright notices</a>
            </li>
          </ul>
        </nav>
      </div>

      <div className="container site-footer__legal">
        <p>© {new Date().getFullYear()} Science Ninja Team Gatchaman OVA &amp; Film Series. All rights reserved.</p>
        <p>
          Promotional site content drawn from the Master Series Bible and Character Sheets, Edition 4.0. Titles,
          schedules, and partners labelled TBA are provisional.
        </p>
      </div>
    </footer>
  )
}
