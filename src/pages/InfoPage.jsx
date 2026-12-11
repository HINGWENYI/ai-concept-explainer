import { site } from '../data/site.js'
import {
  faq,
  contact,
  languages,
  accessibilityNotes,
  privacyText,
  termsText,
  copyright,
} from '../data/info.js'
import { PageHeader, Section, Card, Badge, Icon, Disclosure, NewsletterForm } from '../components/ui.jsx'

export default function InfoPage() {
  return (
    <>
      <PageHeader
        eyebrow="Information & website utilities"
        title="Everything else, in one place"
        lead="FAQ, contact, social accounts, newsletter, language, accessibility, and the legal pages."
        accent="#00BFFF"
      />

      <Section id="faq" eyebrow="FAQ" title="Frequently asked questions">
        <div className="faq-list">
          {faq.map((item, index) => (
            <Disclosure key={item.q} summary={item.q} defaultOpen={index === 0}>
              <p>{item.a}</p>
            </Disclosure>
          ))}
        </div>
      </Section>

      <Section id="contact" eyebrow="Contact" title="Reach the right desk" tone="tint">
        <div className="info-split">
          <div>
            <p className="lead">{contact.intro}</p>
            <ul className="contact-list">
              {contact.channels.map((channel) => (
                <li key={channel.label}>
                  <span>{channel.label}</span>
                  <a href={`mailto:${channel.value}`}>{channel.value}</a>
                </li>
              ))}
            </ul>
            <p className="muted">{contact.note}</p>
          </div>
          <Card className="newsletter-card" id="newsletter">
            <Badge tone="gold">Newsletter</Badge>
            <h3>Get the monthly transmission</h3>
            <p className="muted">
              Production notes, release windows, and cast announcements. Unsubscribe any time.
            </p>
            <NewsletterForm />
          </Card>
        </div>
      </Section>

      <Section id="social" eyebrow="Official social media accounts" title="Follow the official channels">
        <ul className="social-grid">
          {site.social.map((item) => (
            <li key={item.label}>
              <a href={item.url} target="_blank" rel="noopener noreferrer" className="social-grid__link">
                <Icon name={item.icon} />
                <span>
                  <strong>{item.label}</strong>
                  <small>{item.handle}</small>
                </span>
                <Icon name="external" />
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="language" eyebrow="Language selection" title="Read in your language" tone="dark">
        <p className="lead">
          Switch the site language from any page using the selector in the top-right corner, or reset the
          preference here. Additional language packs are published as they finish review.
        </p>
        <ul className="language-grid">
          {languages.map((option) => (
            <li key={option.code}>
              <strong>{option.label}</strong>
              <small>{option.code.toUpperCase()}</small>
            </li>
          ))}
        </ul>
        <p className="muted">
          Original dialogue is Japanese; Joe’s Dominican Spanish callouts are canon and always subtitled.
        </p>
      </Section>

      <Section id="accessibility" eyebrow="Accessibility" title="Built to be used by everyone">
        <div className="a11y-controls">
          <p>
            Quick settings: use the <strong>Reduce motion</strong> and <strong>High contrast</strong> toggles in
            the header. Your choice is remembered on this device.
          </p>
        </div>
        <ul className="checklist checklist--stack">
          {accessibilityNotes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </Section>

      <Section id="privacy" eyebrow="Privacy policy" title="What we collect (very little)" tone="tint">
        <div className="legal">
          {privacyText.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>
      </Section>

      <Section id="terms" eyebrow="Terms of use" title="The short version">
        <div className="legal">
          {termsText.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>
      </Section>

      <Section id="copyright" eyebrow="Copyright notices" title="Rights & credits" tone="tint">
        <div className="legal">
          {copyright.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>
      </Section>
    </>
  )
}
