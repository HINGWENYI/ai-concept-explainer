import { site, news } from '../data/site.js'
import { hrefFor } from '../router.js'
import KeyVisual from '../components/KeyVisual.jsx'
import TrailerPlayer from '../components/TrailerPlayer.jsx'
import { Icon, Stat, Card, Badge } from '../components/ui.jsx'

const quickStats = [
  ['03', 'OVAs'],
  ['03', 'Features'],
  ['05', 'Neon eyes'],
  ['18', 'Ninja techniques'],
]

export default function HomePage() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero__grid">
          <div className="hero__copy">
            <p className="eyebrow">OVA & Film Series · Official Promotional Site</p>
            <h1 id="hero-title" className="hero__title">
              <span className="hero__title-kicker">Science Ninja Team</span>
              <span className="hero__title-name">Gatchaman</span>
            </h1>
            <p className="hero__tagline">{site.tagline}</p>
            <p className="hero__synopsis">{site.synopsis}</p>
            <div className="hero__actions">
              <a className="btn btn--primary" href={`${hrefFor('episodes')}`}>
                Watch order
                <Icon name="arrow" />
              </a>
              <a className="btn btn--ghost" href={`${hrefFor('characters')}`}>
                Meet the five wings
              </a>
            </div>
            <ul className="hero__badges" aria-label="Series facts">
              <li>
                <Badge tone="red">5 continents</Badge>
              </li>
              <li>
                <Badge tone="gold">3 OVAs + 3 films</Badge>
              </li>
              <li>
                <Badge tone="green">Teen and up</Badge>
              </li>
            </ul>
          </div>

          <figure className="hero__visual">
            <KeyVisual />
            <figcaption>Key visual direction — five daylight raptors above a blacked-out sky.</figcaption>
          </figure>
        </div>
        <p className="hero__quote">{site.heroQuote}</p>
      </section>

      <section className="strip" aria-label="At a glance">
        <div className="container strip__grid">
          {quickStats.map(([value, label]) => (
            <Stat key={label} value={value} label={label} />
          ))}
        </div>
      </section>

      <section className="section section--dark" id="trailer" aria-labelledby="trailer-title">
        <div className="container trailer-band">
          <div className="trailer-band__copy">
            <p className="eyebrow">Official trailer</p>
            <h2 id="trailer-title">The teaser, “Five Wings”</h2>
            <p className="lead">
              A first look at the daylight raptor palettes, the God Bird, and the neon-eyed night forms the
              team confesses to only under extreme emotion.
            </p>
            <ul className="checklist">
              <li>Captioned playback on the studio channel</li>
              <li>Chapter markers for every act of the trilogy</li>
              <li>Transcript available in Information</li>
            </ul>
          </div>
          <TrailerPlayer />
        </div>
      </section>

      <section className="section" id="release" aria-labelledby="release-title">
        <div className="container">
          <header className="section-head">
            <p className="eyebrow">Release & broadcast</p>
            <h2 id="release-title">When the five wings arrive</h2>
            <p className="lead">
              Three supplementary OVAs establish the world; three four-hour features carry the war. Release
              order and in-universe order are the same.
            </p>
          </header>

          <div className="release-grid">
            <Card className="release-card">
              <h3>Format</h3>
              <p>{site.release.format}</p>
            </Card>
            <Card className="release-card">
              <h3>Window</h3>
              <p className="release-card__big">{site.release.window}</p>
            </Card>
            <Card className="release-card">
              <h3>Broadcast</h3>
              <p>{site.release.broadcast}</p>
            </Card>
            <Card className="release-card">
              <h3>Rating</h3>
              <p>{site.release.rating}</p>
            </Card>
          </div>

          <ol className="premiere-track" aria-label="Release order">
            <li data-accent="#D4AF37">
              <span>OVA 1</span> Galactor: The Machine and the Fallen Houses
            </li>
            <li data-accent="#F5F6F8">
              <span>OVA 2</span> “Debut, Gatchaman!”
            </li>
            <li data-accent="#F2C811">
              <span>OVA 3</span> Turtle King: The Fifth Wing
            </li>
            <li data-accent="#FF1A2E">
              <span>Movie 1</span> Science Ninja Team Gatchaman
            </li>
            <li data-accent="#B829FF">
              <span>Movie 2</span> Gatchaman II
            </li>
            <li data-accent="#39FF14">
              <span>Movie 3</span> Gatchaman Fighter
            </li>
          </ol>
          <p className="release-note">{site.release.note}</p>
        </div>
      </section>

      <section className="section section--tint" id="news" aria-labelledby="news-title">
        <div className="container">
          <div className="section-head section-head--row">
            <div>
              <p className="eyebrow">Latest news & announcements</p>
              <h2 id="news-title">From the production desk</h2>
            </div>
            <a className="text-link" href={hrefFor('info')}>
              Media & press contacts
              <Icon name="arrow" />
            </a>
          </div>

          <div className="news-grid">
            {news.map((item) => (
              <article className="news-item" key={item.title}>
                <p className="news-item__meta">
                  <Badge tone="outline">{item.tag}</Badge>
                  <time>{item.date}</time>
                </p>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="platforms" aria-labelledby="platforms-title">
        <div className="container platforms">
          <div>
            <p className="eyebrow">Where to watch & follow</p>
            <h2 id="platforms-title">Official streaming partners</h2>
            <p className="lead">
              Authorised viewing and the official social channels. Availability varies by territory; links
              open the partners’ own sites.
            </p>
            <ul className="platform-list">
              {site.streaming.map((item) => (
                <li key={item.label}>
                  <a href={item.url} target="_blank" rel="noopener noreferrer" className="platform-list__link">
                    <Icon name="stream" />
                    <span>
                      <strong>{item.label}</strong>
                      <small>{item.region}</small>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="platforms__subhead">Follow the team</h3>
            <ul className="social-row">
              {site.social.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-row__link"
                    aria-label={`${item.label} — ${item.handle}`}
                  >
                    <Icon name={item.icon} />
                    <span>
                      <strong>{item.handle}</strong>
                      <small>{item.label}</small>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}
