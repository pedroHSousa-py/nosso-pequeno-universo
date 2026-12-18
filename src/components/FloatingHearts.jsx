import { useMemo } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import './FloatingHearts.css'

const colors = ['#F1B8D4', '#B9A0E8', '#F7F0FF', '#e79ac0']

export function HeartShape({ size = 16, color = '#F1B8D4', ...rest }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...rest}>
      <path
        d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 2.9 4.5 6.6 4.5c2.2 0 3.6 1.2 4.4 2.5.8-1.3 2.2-2.5 4.4-2.5 3.7 0 5.7 3.9 4.2 7.3C19.5 16.4 12 21 12 21z"
        fill={color}
      />
    </svg>
  )
}

/** Corações subindo lentamente. Com movimento reduzido, ficam parados e discretos. */
export default function FloatingHearts({ count = 14, active = true, rise = 420, className = '' }) {
  const reduce = useReducedMotion()
  const hearts = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: Math.random() * 100,
        size: 10 + Math.random() * 16,
        delay: Math.random() * 6,
        duration: 7 + Math.random() * 7,
        drift: (Math.random() - 0.5) * 60,
        color: colors[i % colors.length],
        top: Math.random() * 100,
      })),
    [count],
  )
  if (!active) return null
  return (
    <div className={`floating-hearts ${className}`} aria-hidden="true">
      {hearts.map((h, i) =>
        reduce ? (
          <span key={i} className="fh" style={{ left: `${h.left}%`, top: `${h.top}%`, opacity: 0.35 }}>
            <HeartShape size={h.size} color={h.color} />
          </span>
        ) : (
          <motion.span
            key={i}
            className="fh"
            style={{ left: `${h.left}%`, bottom: '-30px' }}
            initial={{ y: 0, opacity: 0 }}
            animate={{ y: [0, -rise], x: [0, h.drift, 0], opacity: [0, 0.85, 0], rotate: [0, h.drift / 3, 0] }}
            transition={{ duration: h.duration, delay: h.delay, repeat: Infinity, ease: 'easeOut' }}
          >
            <HeartShape size={h.size} color={h.color} />
          </motion.span>
        ),
      )}
    </div>
  )
}
