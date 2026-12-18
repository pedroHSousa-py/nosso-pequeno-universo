import { useMemo } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import Moon from './Moon.jsx'
import FloatingHearts from './FloatingHearts.jsx'
import { content } from '../content.js'
import './Finale.css'

const ease = [0.22, 1, 0.36, 1]

function heartPoints(n) {
  return Array.from({ length: n }, (_, i) => {
    const t = (i / n) * Math.PI * 2
    const x = 16 * Math.sin(t) ** 3
    const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))
    return { x: +x.toFixed(2), y: +y.toFixed(2) }
  })
}

export default function Finale() {
  const reduce = useReducedMotion()
  const pts = useMemo(() => heartPoints(18), [])
  const d = `M ${pts.map((p) => `${p.x} ${p.y}`).join(' L ')} Z`
  const { lines, closing, button, eyebrow } = content.finale

  return (
    <section id="final" className="section finale" aria-labelledby="final-title">
      <div className="finale-nebula" aria-hidden="true">
        <motion.span
          className="nebula-a"
          animate={reduce ? undefined : { rotate: 360 }}
          transition={{ duration: 160, repeat: Infinity, ease: 'linear' }}
        />
        <motion.span
          className="nebula-b"
          animate={reduce ? undefined : { rotate: -360 }}
          transition={{ duration: 220, repeat: Infinity, ease: 'linear' }}
        />
      </div>
      <div className="finale-moon" aria-hidden="true">
        <Moon size="var(--finale-moon)" />
      </div>
      <FloatingHearts count={10} rise={900} className="finale-hearts" />

      <div className="finale-inner">
        <p className="eyebrow">{eyebrow}</p>

        <div className="finale-constellation" aria-hidden="true">
          <svg viewBox="-20 -20 40 36">
            <defs>
              <linearGradient id="heartLine" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#B9A0E8" />
                <stop offset="1" stopColor="#F1B8D4" />
              </linearGradient>
              <radialGradient id="coupleGlow">
                <stop offset="0" stopColor="#fff" stopOpacity="1" />
                <stop offset="0.3" stopColor="#F1B8D4" stopOpacity="0.8" />
                <stop offset="1" stopColor="#F1B8D4" stopOpacity="0" />
              </radialGradient>
            </defs>
            <motion.path
              d={d}
              fill="none"
              stroke="url(#heartLine)"
              strokeWidth="0.25"
              strokeLinejoin="round"
              initial={{ pathLength: reduce ? 1 : 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 0.75 }}
              viewport={{ once: true }}
              transition={{ duration: 3.2, ease: 'easeInOut' }}
            />
            {pts.map((p, i) => (
              <motion.circle
                key={i}
                cx={p.x}
                cy={p.y}
                r={i % 3 === 0 ? 0.65 : 0.45}
                fill="#F7F0FF"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: [0, 1, 0.6, 1] }}
                viewport={{ once: true }}
                transition={{ duration: 2.2, delay: 0.15 * i }}
              />
            ))}
            {/* as duas estrelas: nós */}
            {[{ x: -6.5, y: -4.5 }, { x: 6.5, y: -4.5 }].map((s, i) => (
              <g key={i}>
                <motion.circle
                  cx={s.x}
                  cy={s.y}
                  r="4"
                  fill="url(#coupleGlow)"
                  animate={reduce ? undefined : { opacity: [0.6, 1, 0.6], scale: [0.9, 1.1, 0.9] }}
                  style={{ transformOrigin: `${s.x}px ${s.y}px` }}
                  transition={{ duration: 3.4, repeat: Infinity, delay: i * 1.7, ease: 'easeInOut' }}
                />
                <circle cx={s.x} cy={s.y} r="0.9" fill="#fff" />
              </g>
            ))}
            <motion.path
              d="M -6.5 -4.5 Q 0 -8 6.5 -4.5"
              fill="none"
              stroke="#F1B8D4"
              strokeWidth="0.15"
              strokeDasharray="0.6 0.6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.8 }}
              viewport={{ once: true }}
              transition={{ delay: 2.6, duration: 1.4 }}
            />
          </svg>
          <div className="couple-names">
            <span>{content.names.his}</span>
            <span className="couple-amp" aria-hidden="true">✦</span>
            <span>{content.names.hers}</span>
          </div>
        </div>

        <h2 id="final-title" className="sr-only">Até em outras vidas</h2>
        <div className="finale-text">
          {lines.map((line, i) => (
            <motion.p
              key={i}
              className={`finale-line l${i}`}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18, filter: 'blur(6px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 1.4, delay: 0.3 + i * 0.7, ease }}
            >
              {line}
            </motion.p>
          ))}
        </div>

        <motion.p
          className="finale-closing"
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, delay: 0.4 + lines.length * 0.7, ease }}
        >
          {closing}
        </motion.p>

        <motion.button
          type="button"
          className="btn-celestial finale-btn"
          onClick={() => window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.8 + lines.length * 0.7 }}
          whileTap={{ scale: 0.97 }}
        >
          <ArrowUp size={16} strokeWidth={1.6} /> {button}
        </motion.button>
      </div>
    </section>
  )
}
