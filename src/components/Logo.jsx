const GLYPHS = [
  ['G-1', 'M 54 8 L 60 18', '#FF1A2E'],
  ['G-2', 'M 62 30 L 68 34', '#00BFFF'],
  ['G-3', 'M 20 46 L 28 46', '#B829FF'],
  ['G-4', 'M 66 52 L 84 62', '#39FF14'],
  ['G-5', 'M 22 66 L 34 78', '#FFFF14'],
]

export default function Logo({ size = 44, withWordmark = true, className = '' }) {
  return (
    <span className={`logo ${className}`.trim()}>
      <svg
        className="logo__mark"
        width={size}
        height={size}
        viewBox="0 0 88 88"
        role="img"
        aria-label="Science Ninja Team Gatchaman"
      >
        <circle cx="44" cy="44" r="41" fill="none" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.5" />
        <path
          d="M44 72c-6-13-18-18-32-16 8 3 13 8 16 16-6-4-12-5-18-4 5 4 8 9 9 15 6-6 14-9 25-11Z"
          fill="#F5F6F8"
          fillOpacity="0.92"
        />
        <path
          d="M44 72c6-13 18-18 32-16-8 3-13 8-16 16 6-4 12-5 18-4-5 4-8 9-9 15-6-6-14-9-25-11Z"
          fill="#F5F6F8"
          fillOpacity="0.92"
        />
        <path
          d="M44 75c-5-12-14-20-26-24 10-1 18 2 26 9 8-7 16-10 26-9-12 4-21 12-26 24Z"
          fill="currentColor"
          fillOpacity="0.15"
        />
        <circle cx="44" cy="30" r="6.5" fill="#F5F6F8" />
        <path d="M37.5 30 33 26.5v7L37.5 30Z" fill="#E5B83B" />
        <path d="M50.5 30 55 26.5v7L50.5 30Z" fill="#E5B83B" />
        {GLYPHS.map(([id, d, color]) => (
          <path key={id} d={d} stroke={color} strokeWidth="4" strokeLinecap="round" fill="none" />
        ))}
      </svg>
      {withWordmark && (
        <span className="logo__wordmark" aria-hidden="true">
          <span className="logo__kicker">Science Ninja Team</span>
          <span className="logo__name">GATCHAMAN</span>
        </span>
      )}
    </span>
  )
}
