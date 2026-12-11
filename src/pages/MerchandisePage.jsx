import { publications, tradingCards, posters } from '../data/merchandise.js'
import { PageHeader, Section, Card, Badge } from '../components/ui.jsx'
import { hrefFor } from '../router.js'

function BookCover({ item }) {
  return (
    <div className="book" style={{ '--cover': item.accent }} aria-hidden="true">
      <span className="book__spine" />
      <span className="book__badge">{item.badge}</span>
      <span className="book__title">{item.title}</span>
      <span className="book__rule" />
      <span className="book__publisher">GATCHAMAN · EDITION 4.0</span>
    </div>
  )
}

export default function MerchandisePage() {
  return (
    <>
      <PageHeader
        eyebrow="Merchandise & publications"
        title="The production shelf"
        lead="Artbooks, worldbuilding guides, trading cards, and posters — every collectible rendered in the registered production palettes."
        accent="#E5B83B"
      />

      <Section id="publications" eyebrow="Publications" title="Artbooks & guidebooks">
        <div className="publication-list">
          {publications.map((item) => (
            <article className="publication" key={item.id} id={item.id}>
              <BookCover item={item} />
              <div className="publication__body">
                <Badge tone="gold">{item.badge}</Badge>
                <h3>{item.title}</h3>
                <dl className="mini-facts mini-facts--inline">
                  <div>
                    <dt>Format</dt>
                    <dd>{item.format}</dd>
                  </div>
                  <div>
                    <dt>Price</dt>
                    <dd>{item.price}</dd>
                  </div>
                  <div>
                    <dt>Release</dt>
                    <dd>{item.release}</dd>
                  </div>
                </dl>
                <p>{item.summary}</p>
                <ul className="bullet-list">
                  {item.includes.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
                <a className="btn btn--outline" href={`${hrefFor('info')}#contact`}>
                  Where to buy — contact the distributor
                </a>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="trading-cards" eyebrow="Trading cards" title="Three card series" tone="dark">
        <div className="card-series">
          {tradingCards.map((series) => (
            <article key={series.id} className="cardset" style={{ '--accent': series.accent }}>
              <div className="cardset__fan" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <h3>{series.name}</h3>
              <p className="cardset__set">{series.set}</p>
              <p className="muted">{series.summary}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section id="posters" eyebrow="Posters & promotional materials" title="Take the key visuals home" tone="tint">
        <ul className="poster-grid">
          {posters.map((poster) => (
            <li key={poster.id}>
              <div className="poster" style={{ '--poster': poster.accent }} aria-hidden="true">
                <span className="poster__frame" />
                <span className="poster__mark">GATCHAMAN</span>
              </div>
              <h3>{poster.title}</h3>
              <p className="muted">{poster.detail}</p>
            </li>
          ))}
        </ul>
        <Card className="release-note">
          <p>
            Prices, formats, and pre-order windows are placeholder publicity copy and are confirmed by the
            distributor. Promotional assets follow the registered hex palettes; no unregistered hue appears on
            canon merchandise.
          </p>
          <a className="text-link" href={`${hrefFor('info')}#newsletter`}>
            Get restock and pre-order alerts
            <span aria-hidden="true">→</span>
          </a>
        </Card>
      </Section>
    </>
  )
}
