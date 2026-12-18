/** Cenas originais, desenhadas em SVG, para os cartões que não têm foto. */
const HEART = 'M0 8C-3 -4 -20 -4 -20 10C-20 22 -6 30 0 38C6 30 20 22 20 10C20 -4 3 -4 0 8Z'

const dots = (n, w, h) =>
  Array.from({ length: n }, (_, i) => ({ x: (i * 97 + 31) % w, y: (i * 61 + 17) % h, r: 0.8 + (i % 3) * 0.6 }))

function Stars({ n = 34, h = 230 }) {
  return dots(n, 400, h).map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={d.r} fill="#fff" opacity={0.45 + (i % 4) * 0.15} />)
}

/** Duas pessoas de costas, lado a lado */
function Couple({ x, y, color }) {
  return (
    <g transform={`translate(${x} ${y})`} fill={color}>
      <circle cx="-15" cy="-62" r="12" />
      <path d="M-31 0V-30Q-31 -47 -15 -47Q1 -47 1 -30V0Z" />
      <path d="M3 -40Q2 -67 16 -67Q30 -67 29 -40Z" />
      <path d="M2 0V-26Q2 -41 16 -41Q30 -41 30 -26V0Z" />
    </g>
  )
}

function Firework({ x, y, r, color }) {
  return (
    <g transform={`translate(${x} ${y})`} stroke={color} strokeWidth="2.5" strokeLinecap="round">
      {Array.from({ length: 14 }, (_, i) => (
        <g key={i} transform={`rotate(${(i * 360) / 14})`}>
          <line y1={-r * 0.35} y2={-r * 0.8} />
          <circle cy={-r} r="1.6" fill={color} stroke="none" />
        </g>
      ))}
    </g>
  )
}

const scenes = {
  cometa: {
    sky: ['#1c1a52', '#7046b8', '#f1a7b5'],
    art: (
      <>
        <Stars />
        <path d="M318 78L60 8L306 92Z" fill="#dff3ff" opacity="0.55" />
        <path d="M318 78L120 4L312 86Z" fill="#fff" opacity="0.7" />
        <circle cx="316" cy="84" r="8" fill="#fff" />
        <path d="M0 300Q90 235 190 290T400 262V400H0Z" fill="#4a2d7d" />
        <path d="M0 345Q130 290 230 335T400 322V400H0Z" fill="#24113f" />
        <path
          d="M70 322C120 250 160 250 200 222C170 190 152 160 176 148C192 141 200 156 200 164C200 156 208 141 224 148C248 160 230 190 200 222C240 250 280 250 330 316"
          fill="none" stroke="#ff5470" strokeWidth="4" strokeLinecap="round"
        />
        <circle cx="70" cy="322" r="6" fill="#ff5470" />
        <circle cx="330" cy="316" r="6" fill="#ff5470" />
      </>
    ),
  },
  costura: {
    sky: ['#4a2477', '#a65fae', '#f7bcd0'],
    art: (
      <>
        {[[52, 70, '#ffdc7d'], [346, 78, '#b9a0e8'], [60, 318, '#9fd0ff'], [338, 330, '#ffdc7d']].map(([x, y, c]) => (
          <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
            <circle r="21" fill={c} />
            <circle r="15" fill="none" stroke="#24113f" strokeOpacity="0.3" strokeWidth="2" />
            {[[-5, -5], [5, -5], [-5, 5], [5, 5]].map(([a, b]) => <circle key={`${a}${b}`} cx={a} cy={b} r="2.6" fill="#24113f" />)}
          </g>
        ))}
        <path d={HEART} transform="translate(200 92) scale(6)" fill="#ff7f9f" />
        <path d={HEART} transform="translate(200 111) scale(5)" fill="none" stroke="#fff" strokeWidth="0.9" strokeDasharray="2.4 1.7" strokeLinecap="round" />
        <path d="M200 301C230 372 320 372 300 290C290 250 262 236 292 206" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
        <g transform="translate(286 212) rotate(42)">
          <path d="M-5 8Q-5 -4 0 -4Q5 -4 5 8L0 -118L-5 8Z" fill="#eef2ff" stroke="#8d86b8" strokeWidth="1.5" />
          <ellipse cy="-6" rx="1.8" ry="7" fill="#8d86b8" />
        </g>
      </>
    ),
  },
  fogos: {
    sky: ['#130b2e', '#2d1a5e', '#6b3a8f'],
    art: (
      <>
        <Stars n={24} />
        <Firework x={88} y={110} r={62} color="#f1b8d4" />
        <Firework x={322} y={92} r={52} color="#ffdc7d" />
        <Firework x={306} y={216} r={36} color="#9fd0ff" />
        <path d={HEART} transform="translate(200 92) scale(2.7)" fill="none" stroke="#ff6f91" strokeWidth="2.2" strokeDasharray="0.5 4" strokeLinecap="round" />
        <path d="M0 330V290H40V270H80V302H120V330H280V296H325V274H365V300H400V330Z" fill="#1d1040" />
        <rect y="328" width="400" height="72" fill="#12092a" />
        <Couple x={200} y={334} color="#0a0519" />
      </>
    ),
  },
  chama: {
    sky: ['#15204f', '#4a4fa3', '#e9a6b8'],
    art: (
      <>
        <Stars n={26} />
        {[[70, 60], [330, 46], [360, 130]].map(([x, y]) => (
          <path key={x} d={`M${x} ${y}l-46 -26`} stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
        ))}
        <circle cx="200" cy="190" r="112" fill="#ffb35c" opacity="0.2" />
        <path d="M200 72C214 112 268 138 268 198C268 246 238 270 200 270C162 270 132 246 132 198C132 164 156 152 162 122C178 134 182 146 182 158C198 138 204 108 200 72Z" fill="#ff7a4d" />
        <path d="M204 140C214 166 244 180 244 212C244 242 224 258 200 258C176 258 156 242 156 212C156 190 172 184 176 166C188 174 190 182 190 190C200 178 206 160 204 140Z" fill="#ffc25e" />
        <path d={HEART} transform="translate(200 202) scale(1.15)" fill="#fff3d6" />
        <path d="M0 318Q100 278 200 308T400 292V400H0Z" fill="#3f7a5f" />
        <path d="M0 352Q120 318 240 346T400 334V400H0Z" fill="#28553f" />
        {dots(26, 400, 60).map((d, i) => <circle key={i} cx={d.x} cy={338 + d.y} r="3.4" fill={['#f1b8d4', '#fff', '#ffdc7d'][i % 3]} />)}
      </>
    ),
  },
}

export default function PopScene({ name }) {
  const s = scenes[name]
  if (!s) return null
  return (
    <svg className="pop-scene" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={`sky-${name}`} x1="0" y1="0" x2="0" y2="1">
          {s.sky.map((c, i) => <stop key={c} offset={i / 2} stopColor={c} />)}
        </linearGradient>
      </defs>
      <rect width="400" height="400" fill={`url(#sky-${name})`} />
      {s.art}
    </svg>
  )
}
