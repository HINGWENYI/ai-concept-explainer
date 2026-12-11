import { episodes, movies } from '../data/episodes.js'
import { site } from '../data/site.js'
import { PageHeader, Section, Card, Badge, Icon } from '../components/ui.jsx'

function TitleTile({ entry, kind }) {
  return (
    <div
      className={`title-tile title-tile--${kind}`}
      style={{ '--accent': entry.accent }}
      aria-hidden="true"
    >
      <span className="title-tile__scan" />
      <span className="title-tile__label">{entry.label}</span>
      <span className="title-tile__case">{kind === 'ova' ? 'OVA' : 'FEATURE'}</span>
      <span className="title-tile__frame" />
    </div>
  )
}

function StreamingLinks({ sources }) {
  return (
    <ul className="streaming-inline">
      {sources.map((source) => {
        const partner = site.streaming.find((item) => item.label.startsWith(source))
        return (
          <li key={source}>
            <a href={partner?.url ?? '#'} target="_blank" rel="noopener noreferrer">
              <Icon name="stream" />
              {source}
            </a>
          </li>
        )
      })}
    </ul>
  )
}

function EntryCard({ entry, kind }) {
  return (
    <article className={`episode-card ${kind === 'film' ? 'episode-card--film' : ''}`.trim()} id={entry.id}>
      <TitleTile entry={entry} kind={kind} />
      <div className="episode-card__body">
        <p className="episode-card__meta">
          <Badge tone="outline">{entry.label}</Badge>
          <span>{entry.release}</span>
        </p>
        <h3>{entry.title}</h3>
        <p className="episode-card__subtitle">{entry.subtitle}</p>
        <p className="episode-card__runtime">{entry.runtime}</p>
        <p className="episode-card__logline">{entry.logline}</p>
        <details className="disclosure">
          <summary>Synopsis</summary>
          <div className="disclosure__body">
            <p>{entry.synopsis}</p>
            {entry.opening && (
              <p>
                <strong>Opening.</strong> {entry.opening}
              </p>
            )}
            {entry.closing && (
              <p>
                <strong>Closing image.</strong> {entry.closing}
              </p>
            )}
            {entry.acts && (
              <ol className="act-list">
                {entry.acts.map(([act, beats, sdg]) => (
                  <li key={act}>
                    <strong>{act}</strong>
                    <span>{beats}</span>
                    <span className="act-list__sdg">SDG {sdg}</span>
                  </li>
                ))}
              </ol>
            )}
          </div>
        </details>
        <div className="episode-card__stream">
          <p className="minihead">Authorised streaming</p>
          <StreamingLinks sources={entry.streaming} />
        </div>
      </div>
    </article>
  )
}

export default function EpisodesPage() {
  return (
    <>
      <PageHeader
        eyebrow="OVA episodes & movie guide"
        title="Release order is story order"
        lead="Three supplementary OVAs followed by three four-hour features. Start at the coalition, end on the healed Earth."
        accent="#B829FF"
      />

      <Section id="watch-order" tone="tint">
        <nav className="watch-order" aria-label="Watch order">
          <ol>
            {[...episodes, ...movies].map((entry, index) => (
              <li key={entry.id}>
                <a href={`#${entry.id}`}>
                  <span className="watch-order__step">{String(index + 1).padStart(2, '0')}</span>
                  <span className="watch-order__label">{entry.label}</span>
                  <span className="watch-order__title">{entry.title.replace('Science Ninja Team ', '')}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </Section>

      <Section id="ova-guide" eyebrow="OVA episode guide" title="Three supplementary OVAs">
        <div className="episode-list">
          {episodes.map((entry) => (
            <EntryCard key={entry.id} entry={entry} kind="ova" />
          ))}
        </div>
      </Section>

      <Section id="movie-guide" eyebrow="Movie guide" title="Three four-hour features" tone="dark">
        <div className="episode-list">
          {movies.map((entry) => (
            <EntryCard key={entry.id} entry={entry} kind="film" />
          ))}
        </div>
      </Section>

      <Section id="streaming" eyebrow="Where to watch" title="Official streaming services">
        <div className="partner-grid">
          {site.streaming.map((partner) => (
            <Card key={partner.label} className="partner-card">
              <Icon name="stream" />
              <h3>{partner.label}</h3>
              <p className="muted">{partner.region}</p>
              <a href={partner.url} target="_blank" rel="noopener noreferrer" className="text-link">
                Visit partner
                <Icon name="external" />
              </a>
            </Card>
          ))}
        </div>
        <p className="release-note">
          Only authorised partners are listed. Availability, subtitles, and dub tracks vary by territory and are
          set by each service.
        </p>
      </Section>
    </>
  )
}
