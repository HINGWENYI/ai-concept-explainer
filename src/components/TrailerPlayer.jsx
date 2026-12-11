import { Icon } from './ui.jsx'

const chapters = [
  ['00:00', 'Five wings rise'],
  ['00:24', 'The God Bird'],
  ['00:48', 'Blacked-out transit'],
  ['01:12', 'Neon eyes'],
  ['01:34', 'The pendant'],
]

export default function TrailerPlayer() {
  return (
    <div className="trailer">
      <div className="trailer__stage">
        <span className="trailer__grain" aria-hidden="true" />
        <span className="trailer__scan" aria-hidden="true" />
        <div className="trailer__frame" aria-hidden="true">
          <span className="trailer__silhouette trailer__silhouette--a" />
          <span className="trailer__silhouette trailer__silhouette--b" />
          <span className="trailer__silhouette trailer__silhouette--c" />
          <span className="trailer__flare" />
        </div>
        <div className="trailer__overlay">
          <p className="trailer__kicker">Teaser trailer · 1:42 · captions available</p>
          <p className="trailer__title">Five Wings</p>
          <a
            className="trailer__play"
            href="https://www.youtube.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="trailer__play-icon">
              <Icon name="play" />
            </span>
            Watch on YouTube
          </a>
          <p className="trailer__note">
            The official teaser embeds from the studio’s channel at launch. Until then, this page shows the
            storyboard still and a text summary of the teaser so nothing depends on video playback.
          </p>
        </div>
      </div>

      <div className="trailer__meta">
        <ol className="trailer__chapters" aria-label="Trailer chapters">
          {chapters.map(([time, label]) => (
            <li key={time}>
              <span className="trailer__time">{time}</span>
              {label}
            </li>
          ))}
        </ol>
        <div className="trailer__summary">
          <h3>Teaser summary</h3>
          <p>
            Five silhouettes cross a blacked-out sky while golden light bleeds through sealed windows. The God
            Bird rises from open water; a child’s first-aid kit sits beside five weapons; five pairs of eyes
            ignite in their reserved neon hues; and a small pendant catches the last light before the title.
          </p>
        </div>
      </div>
    </div>
  )
}
