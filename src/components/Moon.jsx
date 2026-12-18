import { motion, useReducedMotion } from 'framer-motion'
import './Moon.css'

/** Lua luminosa feita só com CSS (sem imagens). */
export default function Moon({ size = 220, className = '', float = true }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={`moon ${className}`}
      style={{ '--moon-size': typeof size === 'number' ? `${size}px` : size }}
      aria-hidden="true"
      animate={float && !reduce ? { y: [0, -10, 0] } : undefined}
      transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
    >
      <div className="moon-halo" />
      <div className="moon-body">
        <span className="crater c1" />
        <span className="crater c2" />
        <span className="crater c3" />
        <span className="crater c4" />
        <span className="crater c5" />
      </div>
    </motion.div>
  )
}
