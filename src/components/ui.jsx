import { useEffect, useRef, useState } from 'react'

export function Section({ id, eyebrow, title, lead, tone = 'light', className = '', children }) {
  return (
    <section id={id} className={`section section--${tone} ${className}`.trim()}>
      <div className="container">
        {(eyebrow || title) && (
          <header className="section-head">
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            {title && <h2>{title}</h2>}
            {lead && <p className="lead">{lead}</p>}
          </header>
        )}
        {children}
      </div>
    </section>
  )
}

export function PageHeader({ eyebrow, title, lead, accent }) {
  return (
    <header className="page-header" style={accent ? { '--accent': accent } : undefined}>
      <div className="container">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
      </div>
    </header>
  )
}

export function Card({ as: Tag = 'div', className = '', children, ...rest }) {
  return (
    <Tag className={`card ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  )
}

export function Badge({ children, tone = 'default', style }) {
  return (
    <span className={`badge badge--${tone}`} style={style}>
      {children}
    </span>
  )
}

export function Swatch({ hex, label }) {
  return (
    <span className="swatch" title={label ? `${label} ${hex}` : hex}>
      <span className="swatch__chip" style={{ background: hex }} aria-hidden="true" />
      {hex && <code>{hex.toUpperCase()}</code>}
    </span>
  )
}

export function Disclosure({ summary, children, defaultOpen = false }) {
  return (
    <details className="disclosure" open={defaultOpen}>
      <summary>{summary}</summary>
      <div className="disclosure__body">{children}</div>
    </details>
  )
}

export function Stat({ value, label }) {
  return (
    <div className="stat">
      <span className="stat__value">{value}</span>
      <span className="stat__label">{label}</span>
    </div>
  )
}

export function Icon({ name }) {
  const common = { width: 20, height: 20, viewBox: '0 0 24 24', 'aria-hidden': 'true', focusable: 'false' }
  switch (name) {
    case 'x':
      return (
        <svg {...common} fill="currentColor">
          <path d="M17.9 3H21l-6.8 7.8L22 21h-6.3l-4.9-6.4L5.2 21H2l7.3-8.4L2.2 3h6.4l4.4 5.9L17.9 3Zm-1.1 16.2h1.7L7.3 4.7H5.5l11.3 14.5Z" />
        </svg>
      )
    case 'youtube':
      return (
        <svg {...common} fill="currentColor">
          <path d="M21.6 7.2a2.6 2.6 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.6 2.6 0 0 0 2.4 7.2 27 27 0 0 0 2 12a27 27 0 0 0 .4 4.8 2.6 2.6 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.6 2.6 0 0 0 1.8-1.8A27 27 0 0 0 22 12a27 27 0 0 0-.4-4.8ZM10 15V9l5.2 3-5.2 3Z" />
        </svg>
      )
    case 'instagram':
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
          <circle cx="12" cy="12" r="3.8" />
          <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'tiktok':
      return (
        <svg {...common} fill="currentColor">
          <path d="M16.5 3c.4 2.2 1.7 3.7 3.9 3.9v3c-1.5 0-2.8-.4-3.9-1.2v5.9a5.7 5.7 0 1 1-5.7-5.7c.3 0 .6 0 .9.1v3.1a2.7 2.7 0 1 0 1.9 2.5V3h2.9Z" />
        </svg>
      )
    case 'stream':
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="2.5" y="5" width="19" height="13" rx="2.5" />
          <path d="M10 9.2v4.6l4-2.3-4-2.3Z" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'play':
      return (
        <svg {...common} fill="currentColor">
          <path d="M8 5.5v13l11-6.5-11-6.5Z" />
        </svg>
      )
    case 'arrow':
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      )
    case 'external':
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M14 4h6v6M20 4l-8.5 8.5M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
        </svg>
      )
    case 'menu':
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      )
    case 'close':
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      )
    default:
      return null
  }
}

export function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle')
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  function resetSoon() {
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setStatus('idle'), 5000)
  }

  function onSubmit(event) {
    event.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus('error')
      return
    }
    setStatus('success')
    setEmail('')
    resetSoon()
  }

  return (
    <form className="newsletter" onSubmit={onSubmit} noValidate>
      <label htmlFor="newsletter-email">Email address</label>
      <div className="newsletter__row">
        <input
          id="newsletter-email"
          type="email"
          name="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value)
            if (status === 'error') setStatus('idle')
          }}
          aria-invalid={status === 'error'}
          aria-describedby="newsletter-status"
        />
        <button className="btn btn--primary" type="submit">
          Subscribe
        </button>
      </div>
      <p id="newsletter-status" className={`newsletter__status newsletter__status--${status}`} role="status">
        {status === 'success' && 'Thank you — you’re on the transmission list. (Demonstration only; no data is stored.)'}
        {status === 'error' && 'Please enter a valid email address.'}
        {status === 'idle' && 'Monthly production notes and release windows. No spam, no tracking.'}
      </p>
    </form>
  )
}
