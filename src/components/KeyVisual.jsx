const WINGS = [
  { slot: 'G-1', bird: 'Peregrine Falcon', name: 'Ken', eye: '#FF1A2E', suit: '#F5F6F8', edge: '#B8C0C8', x: 44 },
  { slot: 'G-2', bird: 'Andean Condor', name: 'Jun', eye: '#00BFFF', suit: '#162B4D', edge: '#4DA6FF', x: 132 },
  { slot: 'G-3', bird: 'Ridgeway Hawk', name: 'Joe', eye: '#B829FF', suit: '#C9242B', edge: '#663399', x: 220 },
  { slot: 'G-4', bird: 'White-bellied Sea Eagle', name: 'Ryu', eye: '#39FF14', suit: '#2E7D32', edge: '#9EF01A', x: 308 },
  { slot: 'G-5', bird: 'Eurasian Eagle-Owl', name: 'Jinpei', eye: '#FFFF14', suit: '#F2C811', edge: '#F26419', x: 396 },
]

export default function KeyVisual({ className = '' }) {
  return (
    <svg
      className={`keyvisual ${className}`.trim()}
      viewBox="0 0 440 520"
      role="img"
      aria-labelledby="kv-title kv-desc"
    >
      <title id="kv-title">Five wings key visual</title>
      <desc id="kv-desc">
        Five Bird Styles — Peregrine Falcon, Andean Condor, Ridgeway Hawk, White-bellied Sea Eagle, and
        Eurasian Eagle-Owl — in daylight raptor colours, crossing a blackened sky.
      </desc>
      <defs>
        <linearGradient id="kv-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0A1424" />
          <stop offset="0.55" stopColor="#12233A" />
          <stop offset="1" stopColor="#1E3230" />
        </linearGradient>
        <radialGradient id="kv-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#F8E3A6" stopOpacity="0.95" />
          <stop offset="0.45" stopColor="#E5B83B" stopOpacity="0.35" />
          <stop offset="1" stopColor="#E5B83B" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="kv-phoenix" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FF1A2E" stopOpacity="0.9" />
          <stop offset="0.5" stopColor="#E5B83B" stopOpacity="0.75" />
          <stop offset="1" stopColor="#FFFF14" stopOpacity="0" />
        </linearGradient>
        <g id="kv-bird">
          <path
            d="M0 34 4.6 20.5 11 19.6 14.4 22.6 30 9.4 43.4 20 46.2 27 34.6 25 17.2 31.4 15.6 44 0 48.6 -15.6 44 -17.2 31.4 -34.6 25 -46.2 27 -43.4 20 -30 9.4 -14.4 22.6 -11 19.6 -4.6 20.5Z"
            strokeLinejoin="round"
          />
          <circle cx="0" cy="30" r="2.9" />
        </g>
      </defs>

      <rect width="440" height="520" fill="url(#kv-sky)" />
      <circle className="keyvisual__sun" cx="220" cy="150" r="150" fill="url(#kv-sun)" />

      <g className="keyvisual__grid" stroke="#D8DEE4" strokeOpacity="0.08" strokeWidth="1">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((row) => (
          <line key={row} x1="0" y1={70 + row * 56} x2="440" y2={70 + row * 56} />
        ))}
      </g>

      <path
        className="keyvisual__ray keyvisual__ray--a"
        d="M220 150 96 470M220 150 160 490M220 150 344 470M220 150 280 490"
        stroke="url(#kv-phoenix)"
        strokeWidth="2"
        fill="none"
      />

      <g className="keyvisual__birds">
        {WINGS.map((wing, index) => (
          <g
            key={wing.slot}
            className="keyvisual__wing"
            style={{ animationDelay: `${index * 0.32}s`, '--eye': wing.eye }}
            transform={`translate(${wing.x} ${128 + Math.abs(2 - index) * 46})`}
          >
            <ellipse className="keyvisual__eye-glow" cx="0" cy="30" rx="26" ry="18" />
            <use href="#kv-bird" fill={wing.suit} stroke={wing.edge} strokeWidth="1.4" />
            <circle cx="0" cy="30" r="1.7" fill={wing.eye} />
            <text className="keyvisual__label" x="0" y="70" textAnchor="middle">
              {wing.slot}
            </text>
          </g>
        ))}
      </g>

      <g className="keyvisual__orbit" fill="none" stroke="#F5F6F8" strokeOpacity="0.16">
        <ellipse cx="220" cy="372" rx="180" ry="52" />
        <ellipse cx="220" cy="404" rx="140" ry="34" strokeOpacity="0.1" />
      </g>
      <g className="keyvisual__ship">
        <path
          d="M220 350c22 0 34 8 46 12l-12-20c8-1 14 2 20 8-6-14-20-22-34-24h-40c-14 2-28 10-34 24 6-6 12-9 20-8l-12 20c12-4 24-12 46-12Z"
          fill="#DCEEFF"
          fillOpacity="0.9"
        />
        <circle cx="196" cy="360" r="2.4" fill="#39FF14" />
        <circle cx="244" cy="360" r="2.4" fill="#39FF14" />
        <text className="keyvisual__ship-label" x="220" y="398" textAnchor="middle">
          GOD BIRD
        </text>
      </g>

      <g className="keyvisual__legend">
        {WINGS.map((wing, index) => (
          <g key={wing.slot} transform={`translate(20 ${452 + index * 13})`}>
            <circle cx="4" cy="-4" r="3.2" fill={wing.eye} />
            <text x="14" y="0" className="keyvisual__legend-text">
              {wing.slot} · {wing.name} — {wing.bird}
            </text>
          </g>
        ))}
      </g>
    </svg>
  )
}
