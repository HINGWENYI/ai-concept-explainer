import { site } from '../data/site.js'
import { storyArcs, worldbuilding } from '../data/world.js'
import { PageHeader, Section, Card, Badge, Disclosure } from '../components/ui.jsx'

const identity = [
  ['Official title', 'Science Ninja Team Gatchaman'],
  ['Working banner', 'Science Ninja Team Gatchaman (preliminary banner)'],
  [
    'Alternative titles',
    'Gatchaman — OVA & Film Series; 科学忍者隊ガッチャマン (Japanese editorial reference); “Five Wings” teaser title',
  ],
  [
    'Format',
    'Three supplementary OVAs followed by three four-hour theatrical features, plus a post-credits epilogue',
  ],
  ['Genre', 'Science-fiction adventure · science-ninja action · political dystopia · family drama · ecological science fiction · coming-of-age ensemble'],
  [
    'Target audience',
    'Teen-and-up action audience. Darkness is rendered through policy, hierarchy, and institutional cruelty — never sexualization of the underage cast, never gore for its own sake.',
  ],
  ['Tone', 'Grounded military science fiction with mythic shonen escalation; operatic emotion, documentary texture; optimistic adventure carried on very real grief and cost.'],
  ['Visual signature', 'Five daylight Bird Styles — white, blue, red, green, yellow — against five shadowed Demon Forms lit only by species-coded neon eyes.'],
  ['Structure inspiration', 'Painterly realism, chromatic storytelling, species-accurate raptor silhouettes, and cultural authenticity in motion.'],
  ['End state', 'Galactor falls; the UN/ISO democratic order returns; DTS remains endemic. The world is healed, not reset.'],
]

const premise = [
  {
    title: 'The central question',
    body: 'Can people who inherit systems designed to divide them learn to cooperate, care, and choose one another — and can the world survive accepting that change is not the same as ruin?',
  },
  {
    title: 'External struggle',
    body: 'Defend civilians, energy security, ecological stability, and democratic cooperation from Galactor’s technological aggression and institutional oppression.',
  },
  {
    title: 'Internal struggle',
    body: 'Work through grief, distrust, exclusion, trauma, inherited violence, intimacy, and the slow construction of family among people who do not naturally communicate.',
  },
  {
    title: 'The central contradiction',
    body: 'DTS cannot be stopped by restoring an imagined unchanged humanity. The heroes must distinguish genuine medical care from political exploitation, and adaptation from coercion.',
  },
]

const production = [
  {
    year: 'Source lineage',
    title: 'Nine editions in one canon',
    body: 'Edition 4.0 consolidates the illustrated worldbuilding codex, World Codex Vols. I–II, the prose development bible, the Expanded Production Draft, the Edition 3.0 canon lock, and the Color Palette Codex into one canonical structure.',
  },
  {
    year: 'Companions',
    title: 'Two companion volumes',
    body: 'The Master Series Bible (Volume I) governs world rules, institutions, technology, biology, chronicle, and relationships. Character Sheets (Volume II) holds the twenty principal dossiers, palettes, voice direction, and design keys.',
  },
  {
    year: 'Resolution policy',
    title: 'Nothing is silently resolved',
    body: 'Open checkpoints are ADOPTED, PROPOSED, or openly OPEN. The Resolution Register keeps the writers honest about what is settled and what needs approval at screenplay lock.',
  },
  {
    year: 'Languages',
    title: 'Delivery law on dialogue',
    body: 'Joe’s Dominican Spanish unlocks only on the firing solution; other cast speak native-language lines where intimacy or grief demands, subtitled — never phonetic caricature.',
  },
]

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About the anime"
        title="Five Wings · Five Continents · One Chosen Family"
        lead="An animated OVA and film series about five young operatives who defend an accountable world from a machine empire built by the people who fear it."
        accent="#007BA7"
      />

      <Section id="identity" eyebrow="Identity" title="Official title & format">
        <dl className="fact-table">
          {identity.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="synopsis" eyebrow="Synopsis & premise" title="The story in one breath" tone="tint">
        <div className="prose-split">
          <div className="prose">
            <p className="dropcap">{site.synopsis}</p>
            <blockquote className="pullquote">
              {site.coreRule}
              <cite>Core rule of the property</cite>
            </blockquote>
          </div>
          <div className="premise-grid">
            {premise.map((item) => (
              <Card key={item.title} className="premise-card">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      <Section
        id="setting"
        eyebrow="Setting · time period · locations"
        title="Sanctuaries against sealed space"
        lead="The saga’s home waters are Kanagawa Prefecture. The sanctuaries are deliberately mundane — a research institute, a marina club, a harbor office, a snack bar — defined by glass, open water, and doors never locked."
        accent="#39FF14"
      >
        <div className="location-pair">
          <Card className="location-card location-card--day">
            <Badge tone="outline">Daylight</Badge>
            <h3>Open by design</h3>
            <p>
              Southern Kanagawa Research Institute · Marine Club “Shell” / Crescent Coral · Kanagawa Yacht
              Harbor Management Office · Snack J, Utoland City · Nakanishi Hospital, Tohoku.
            </p>
            <p className="muted">
              Lit as if the sun were on the squad’s side: visible horizons, open water, working laboratories,
              improvised repairs.
            </p>
          </Card>
          <Card className="location-card location-card--night">
            <Badge tone="dark">Sealed</Badge>
            <h3>Blacked-out by law</h3>
            <p>
              Satanhofen & Galatown · the machine’s sealed transit · covered windows · inspection gates · a
              palace that is also a machine room.
            </p>
            <p className="muted">
              Galactor hides the world from its population; Gatchaman opens routes through it.
            </p>
          </Card>
        </div>

        <h3 className="subhead">The six thematic pillars</h3>
        <ol className="pillar-list">
          {worldbuilding.map((pillar, index) => (
            <li key={pillar.title}>
              <span className="pillar-list__num">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h4>{pillar.title}</h4>
                <p>{pillar.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="muted">
          Time period: a present-day world running on inherited institutions — scaled by two years between Movie
          1 and Movie 2, then weeks to Fighter.
        </p>
      </Section>

      <Section
        id="conflict"
        eyebrow="Themes & central conflicts"
        title="The war’s ledger"
        tone="dark"
        lead="Every Galactor scheme can be located in one question: which goal is violated, and whose specialty answers it? The audience sees homework bans, licences, clinics, and harvests — the goals as lived stakes."
      >
        <div className="conflict-grid">
          {storyArcs.map((arc) => (
            <article key={arc.id} className="conflict-card">
              <p className="conflict-card__num">{arc.number}</p>
              <h3>{arc.title}</h3>
              <p>{arc.logline}</p>
              <p className="conflict-card__sdg">Ledger anchor · SDG {arc.sdg}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section id="production" eyebrow="Production history" title="How the canon was locked">
        <div className="timeline">
          {production.map((item) => (
            <article key={item.title} className="timeline__item">
              <span className="timeline__year">{item.year}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="count" eyebrow="Number of OVA episodes and films" title="Three OVAs, three features" tone="tint">
        <div className="count-grid">
          <Card className="count-card">
            <p className="count-card__value">3</p>
            <h3>OVA episodes</h3>
            <ul>
              <li>Galactor: The Machine and the Fallen Houses</li>
              <li>“Debut, Gatchaman!” (the Pilot)</li>
              <li>Turtle King: The Fifth Wing</li>
            </ul>
          </Card>
          <Card className="count-card">
            <p className="count-card__value">3</p>
            <h3>Films</h3>
            <ul>
              <li>Science Ninja Team Gatchaman — four hours</li>
              <li>Science Ninja Team Gatchaman II — four hours</li>
              <li>Gatchaman Fighter — four hours + post-credits</li>
            </ul>
          </Card>
          <Card className="count-card">
            <p className="count-card__value">4</p>
            <h3>Act architecture per film</h3>
            <p className="muted">Each four-hour feature is built as four ~55–60 minute acts, each anchored to a named goal. <Disclosure summary="Read more">A proposed development layer sequences every act to one violation of the SDGs, so the war has a ledger without a character ever saying “Goal 5.”</Disclosure></p>
          </Card>
        </div>
        <p className="release-note">{site.release.note}</p>
      </Section>
    </>
  )
}
