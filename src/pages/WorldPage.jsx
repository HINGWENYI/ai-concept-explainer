import {
  storyArcs,
  worldbuilding,
  chronology,
  locations,
  factions,
  technology,
  techniqueList,
  historicalEvents,
} from '../data/world.js'
import { PageHeader, Section, Card, Badge, Disclosure } from '../components/ui.jsx'

const roster = [
  ['G-1', 'Ken Hayabusa', 'Peregrine Falcon', 'Pilot, disguise specialist, aerial insertion'],
  ['G-2', 'Jun Shiratori', 'Andean Condor', 'Second-in-command; science, engineering, cyber operations; swordswoman'],
  ['G-3', 'Joe Takano', 'Ridgeway Hawk', 'Strike, marksmanship, demolitions, driving'],
  ['G-4', 'Ryu Washio', 'White-bellied Sea Eagle', 'Rescue, reconnaissance, marine operations, heavy combat'],
  ['G-5', 'Jinpei Tsubakurou', 'Eurasian Eagle-Owl', 'Medicine, field improvisation, electronics, emotional integration'],
]

const doubleAvian = [
  ['G-1', 'Ken Hayabusa (隼健)', 'Peregrine falcon', 'Accurate — but the honest name hides the most: he lives behind masks.'],
  ['G-2', 'Jun Shiratori (白鳥ジュン)', 'White bird / swan', 'She is the dark condor; the name of light on the bird of shadow.'],
  ['G-3', 'Joe Takano (鷹野ジョー)', 'Hawk field', 'He fled every field he was planted in.'],
  ['G-4', 'Ryu Washio (鷲尾竜)', 'Eagle tail', 'The gentlest eagle ever drawn.'],
  ['G-5', 'Jinpei Tsubakurou (燕甚平)', 'Swallow', 'A nocturnal owl — and the swallow’s clan is extinct.'],
]

export default function WorldPage() {
  return (
    <>
      <PageHeader
        eyebrow="Story & world"
        title="The Chronicle of the Age"
        lead="World-building, institutions, sacred technology, and the six-step story spine. Release order and in-universe order are the same order."
        accent="#39FF14"
      />

      <Section
        id="storyline"
        eyebrow="Main storyline & story arcs"
        title="The escalation ladder"
        lead="Street-level mystery → team completes → the machine war → the transfiguration war and family tragedy → theocratic Doomsday and mythic rebirth."
      >
        <div className="arc-list">
          {storyArcs.map((arc, index) => (
            <article key={arc.id} className="arc">
              <div className="arc__rail" aria-hidden="true">
                <span>{String(index + 1).padStart(2, '0')}</span>
              </div>
              <div className="arc__body">
                <p className="arc__num">
                  <Badge tone="outline">{arc.number}</Badge>
                  <span className="arc__sdg">{arc.sdg}</span>
                </p>
                <h3>{arc.title}</h3>
                <p className="arc__logline">{arc.logline}</p>
                <p className="muted">{arc.purpose}</p>
                <Disclosure summary={`Beat sheet — ${arc.beats.length} beats`}>
                  <ol className="beat-list">
                    {arc.beats.map((beat) => (
                      <li key={beat}>{beat}</li>
                    ))}
                  </ol>
                  <p className="arc__closing">
                    <strong>Closing image.</strong> {arc.closing}
                  </p>
                </Disclosure>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="worldbuilding" eyebrow="World-building" title="Premise and dramatic engine" tone="dark">
        <div className="roster-table-wrap">
          <table className="data-table data-table--dark">
            <caption>The original roster order — the first slot is not the sole source of authority</caption>
            <thead>
              <tr>
                <th scope="col">Slot</th>
                <th scope="col">Name</th>
                <th scope="col">Bird Style</th>
                <th scope="col">Operational function</th>
              </tr>
            </thead>
            <tbody>
              {roster.map((row) => (
                <tr key={row[0]}>
                  <th scope="row">{row[0]}</th>
                  <td>{row[1]}</td>
                  <td>{row[2]}</td>
                  <td>{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="muted">
          Jun holds the official Second-in-Command portfolio; leadership circulates by specialty. Ken’s leadership
          is proven by flying toward the worst news, not by issuing the most orders.
        </p>

        <h3 className="subhead">The Double-Avian Motif</h3>
        <p className="muted">
          Every registered Japanese surname is bird-coded — and deliberately ironic against the Bird Style. Public
          names are masks; Bird Style reveals the deeper personal and ancestral resonance.
        </p>
        <ul className="motif-grid">
          {doubleAvian.map(([slot, name, meaning, irony]) => (
            <li key={slot}>
              <span className="motif-grid__slot">{slot}</span>
              <strong>{name}</strong>
              <span className="motif-grid__meaning">{meaning}</span>
              <p>{irony}</p>
            </li>
          ))}
        </ul>

        <h3 className="subhead">The five thematic pillars</h3>
        <div className="pillar-cards">
          {worldbuilding.map((item) => (
            <Card key={item.title} className="pillar-card">
              <h4>{item.title}</h4>
              <p>{item.body}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        id="locations"
        eyebrow="Countries, cities & locations"
        title="Flashpoints across a divided world"
        lead="Each location expresses a different conflict between public life and controlled space: hidden cities, sealed transit, occupied laboratories, sinking communities, forests under fire."
      >
        <ul className="location-map">
          {locations.map((loc) => (
            <li key={loc.id} style={{ '--region-hue': regionHue(loc.region) }}>
              <span className="location-map__pin" aria-hidden="true" />
              <p className="location-map__region">{loc.region}</p>
              <h3>{loc.name}</h3>
              <p className="location-map__role">{loc.role}</p>
              <p className="muted">{loc.detail}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="factions"
        eyebrow="Organisations, factions & groups"
        title="Two ways to run a world"
        tone="tint"
        lead="Galactor’s regime is not conquest alone but the replacement of public accountability with machine authority."
      >
        <div className="faction-columns">
          <div>
            <h3 className="faction-heading">Accountable order</h3>
            <ul className="faction-list">
              {factions
                .filter((item) => item.align === 'order')
                .map((item) => (
                  <li key={item.name}>
                    <h4>{item.name}</h4>
                    <p>{item.note}</p>
                  </li>
                ))}
            </ul>
          </div>
          <div>
            <h3 className="faction-heading faction-heading--machine">The machine empire</h3>
            <ul className="faction-list faction-list--machine">
              {factions
                .filter((item) => item.align === 'machine')
                .map((item) => (
                  <li key={item.name}>
                    <h4>{item.name}</h4>
                    <p>{item.note}</p>
                  </li>
                ))}
            </ul>
          </div>
        </div>

        <h3 className="subhead">Rank ladder & five-tier caste system</h3>
        <p className="muted">Rank determines command authority; caste determines legal and social worth. Caste overrides rank.</p>
        <ol className="caste-ladder">
          {[
            ['Layer 1', 'Coalition patrons & sovereign houses', 'Own the system’s wealth and inherited legitimacy.'],
            ['Layer 2', 'Sub-leaders', 'Berg Katse, Count Erun; Gel Sadra as puppet anomaly.'],
            ['Layer 3', 'Mecha commanders & hitmerchants', 'Military operations and targeted violence.'],
            ['Layer 4', 'Strikers & bodyguards', 'Enforce daily discipline and execute orders.'],
            ['Layer 5', 'Disposable troops', 'The mask-wearing rank and file, abandoned to die.'],
            ['Below', 'Captives & household women', 'Denied agency, safety, and legal protection.'],
          ].map(([layer, name, detail], index) => (
            <li key={layer} style={{ '--step': index }}>
              <span className="caste-ladder__layer">{layer}</span>
              <strong>{name}</strong>
              <span className="muted">{detail}</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        id="technology"
        eyebrow="Technology, magic & the supernatural"
        title="Sacred technology and biological arts"
        tone="dark"
        lead="The bracelet does not make the warrior. It is an identification key and a bridge between body, Bird Style, and vehicle; it does not manufacture courage or personality."
      >
        <div className="tech-grid">
          {technology.map((item) => (
            <Card key={item.name} className="tech-card">
              <Badge tone="dark">{item.kind}</Badge>
              <h3>{item.name}</h3>
              <p>{item.body}</p>
              <p className="tech-card__limit">
                <strong>Limit.</strong> {item.constraints}
              </p>
            </Card>
          ))}
        </div>

        <h3 className="subhead">The eighteen techniques</h3>
        <ol className="techmoves">
          {techniqueList.map(([name, category], index) => (
            <li key={name}>
              <span className="techmoves__num">{String(index + 1).padStart(2, '0')}</span>
              <span>{name}</span>
              <span className="techmoves__cat">{category}</span>
            </li>
          ))}
        </ol>
        <p className="muted">
          The canon list is fixed at eighteen. New moves are variations on existing entries, not additions;
          improvisation is a production principle, not a nineteenth named attack.
        </p>
      </Section>

      <Section id="history" eyebrow="Important historical events" title="The load-bearing moments" tone="tint">
        <ol className="event-list">
          {historicalEvents.map((item) => (
            <li key={item.event}>
              <span className="event-list__year">{item.year}</span>
              <p>{item.event}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="timeline" eyebrow="Timeline & chronology" title="One timeline">
        <ol className="chrono">
          {chronology.map((item) => (
            <li key={item.when}>
              <time>{item.when}</time>
              <p>{item.what}</p>
            </li>
          ))}
        </ol>
      </Section>
    </>
  )
}

function regionHue(region) {
  const map = {
    Japan: '#E5B83B',
    Germany: '#8C0F1A',
    'Vatican City': '#5E2B7A',
    China: '#F26419',
    Malaysia: '#39FF14',
    Caribbean: '#B829FF',
    Iran: '#D4AF37',
    'West Africa': '#4CAF50',
    'Earth orbit': '#00BFFF',
  }
  return map[region] || '#00BFFF'
}
