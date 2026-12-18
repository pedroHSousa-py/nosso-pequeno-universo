import { motion, useReducedMotion } from 'framer-motion'

const palettes = [
  { petal: '#F1B8D4', inner: '#fbe3ef', core: '#fff6c9', glow: 'rgba(241,184,212,0.75)' },
  { petal: '#B9A0E8', inner: '#e4d8fb', core: '#fff3d6', glow: 'rgba(185,160,232,0.75)' },
  { petal: '#d69ce6', inner: '#f4dcfb', core: '#fff1c4', glow: 'rgba(214,156,230,0.75)' },
  { petal: '#f3a6c8', inner: '#ffd9ea', core: '#fffbe0', glow: 'rgba(243,166,200,0.75)' },
]

/** Pétalas de diferentes formatos. */
function Bloom({ variant, p }) {
  if (variant === 0) {
    // margarida de 8 pétalas
    return (
      <g>
        {Array.from({ length: 8 }, (_, i) => (
          <ellipse key={i} cx="0" cy="-13" rx="5.2" ry="12" fill={p.petal} opacity="0.92" transform={`rotate(${i * 45})`} />
        ))}
        {Array.from({ length: 8 }, (_, i) => (
          <ellipse key={`in${i}`} cx="0" cy="-8" rx="2.6" ry="6" fill={p.inner} opacity="0.8" transform={`rotate(${i * 45 + 22.5})`} />
        ))}
        <circle r="5.5" fill={p.core} />
      </g>
    )
  }
  if (variant === 1) {
    // lírio de 6 pétalas pontudas
    return (
      <g>
        {Array.from({ length: 6 }, (_, i) => (
          <path
            key={i}
            d="M0 0 C 7 -8, 6 -20, 0 -27 C -6 -20, -7 -8, 0 0 Z"
            fill={p.petal}
            opacity="0.9"
            transform={`rotate(${i * 60})`}
          />
        ))}
        {Array.from({ length: 6 }, (_, i) => (
          <path key={`v${i}`} d="M0 -3 L0 -18" stroke={p.inner} strokeWidth="1.2" strokeLinecap="round" transform={`rotate(${i * 60})`} />
        ))}
        <circle r="4" fill={p.core} />
      </g>
    )
  }
  // flor redonda em camadas (tipo rosa estilizada)
  return (
    <g>
      {Array.from({ length: 5 }, (_, i) => (
        <circle key={i} cx="0" cy="-11" r="10" fill={p.petal} opacity="0.85" transform={`rotate(${i * 72})`} />
      ))}
      {Array.from({ length: 5 }, (_, i) => (
        <circle key={`m${i}`} cx="0" cy="-6" r="6.5" fill={p.inner} opacity="0.85" transform={`rotate(${i * 72 + 36})`} />
      ))}
      <circle r="5" fill={p.core} />
    </g>
  )
}

/** Flor luminosa interativa (SVG), com caule balançando ao vento. */
export default function Flower({ index, height = 150, opened, active, onClick, label }) {
  const reduce = useReducedMotion()
  const p = palettes[index % palettes.length]
  const variant = index % 3
  const curve = (index % 2 ? 1 : -1) * (6 + (index % 4) * 3)
  const stemTop = 30
  const h = height

  return (
    <motion.button
      type="button"
      className={`flower ${opened ? 'is-opened' : ''} ${active ? 'is-active' : ''}`}
      onClick={onClick}
      aria-label={label}
      aria-pressed={active}
      style={{ '--glow': p.glow }}
      whileTap={{ scale: 0.94 }}
    >
      <motion.svg
        viewBox={`-40 0 80 ${h}`}
        width="80"
        height={h}
        style={{ originX: 0.5, originY: 1 }}
        animate={reduce ? undefined : { rotate: [-2.2, 2.2, -2.2] }}
        transition={{ duration: 4 + (index % 5) * 0.7, repeat: Infinity, ease: 'easeInOut', delay: index * 0.3 }}
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`fglow${index}`}>
            <stop offset="0" stopColor={p.petal} stopOpacity="0.75" />
            <stop offset="1" stopColor={p.petal} stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* caule e folhas */}
        <path
          d={`M0 ${h} C ${curve} ${h * 0.7}, ${-curve} ${h * 0.45}, 0 ${stemTop}`}
          stroke="#6fa58f"
          strokeOpacity="0.85"
          strokeWidth="2.2"
          fill="none"
        />
        <path d={`M0 ${h * 0.68} C 10 ${h * 0.6}, 20 ${h * 0.6}, 24 ${h * 0.56} C 16 ${h * 0.66}, 8 ${h * 0.68}, 0 ${h * 0.68} Z`} fill="#7cb79c" opacity="0.75" />
        <path d={`M0 ${h * 0.8} C -10 ${h * 0.73}, -18 ${h * 0.73}, -22 ${h * 0.69} C -14 ${h * 0.79}, -6 ${h * 0.81}, 0 ${h * 0.8} Z`} fill="#6aa58a" opacity="0.7" />

        {/* brilho e flor */}
        <circle className="flower-aura" cx="0" cy={stemTop} r="34" fill={`url(#fglow${index})`} />
        <g transform={`translate(0 ${stemTop})`}>
          <g className="flower-bloom">
            <Bloom variant={variant} p={p} />
          </g>
        </g>
      </motion.svg>
    </motion.button>
  )
}
