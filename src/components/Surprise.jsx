import { useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Gift, Sparkles } from 'lucide-react'
import Section from './Section.jsx'
import { content } from '../content.js'
import { createShuffleBag } from '../utils/random.js'
import './Surprise.css'

const burst = Array.from({ length: 10 }, (_, i) => {
  const a = (i / 10) * Math.PI * 2
  return { x: Math.cos(a) * 110, y: Math.sin(a) * 80 - 50, d: i * 0.02 }
})

export default function Surprise() {
  const { messages } = content.surprise
  const reduce = useReducedMotion()
  const bag = useMemo(() => createShuffleBag(messages.length), [messages.length])
  const [msg, setMsg] = useState(null) // índice da mensagem atual
  const [round, setRound] = useState(0)
  const [lidOpen, setLidOpen] = useState(false)
  const busy = useRef(false)

  const reveal = () => {
    if (busy.current) return
    busy.current = true
    const nextIdx = bag.next()
    if (lidOpen) {
      // fecha rapidinho e abre de novo
      setLidOpen(false)
      window.setTimeout(() => {
        setLidOpen(true)
        setMsg(nextIdx)
        setRound((r) => r + 1)
        busy.current = false
      }, reduce ? 50 : 420)
    } else {
      setLidOpen(true)
      setMsg(nextIdx)
      setRound((r) => r + 1)
      window.setTimeout(() => { busy.current = false }, 400)
    }
  }

  return (
    <Section
      id="surpresa"
      className="surprise-section"
      eyebrow={content.surprise.eyebrow}
      title={content.surprise.title}
      subtitle={content.surprise.subtitle}
    >
      <div className="surprise">
        <div className="gift-stage">
          <motion.button
            type="button"
            className="gift"
            onClick={reveal}
            aria-label={msg === null ? content.surprise.button : content.surprise.again}
            animate={!lidOpen && !reduce ? { rotate: [0, -2, 2, -1, 0] } : { rotate: 0 }}
            transition={!lidOpen ? { duration: 2.4, repeat: Infinity, repeatDelay: 1.6 } : { duration: 0.3 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="gift-glow" aria-hidden="true" />
            <motion.span
              className="gift-lid"
              aria-hidden="true"
              animate={lidOpen ? { y: -64, rotate: -12, x: -10 } : { y: 0, rotate: 0, x: 0 }}
              transition={{ type: 'spring', stiffness: 220, damping: 14 }}
            >
              <span className="gift-bow l" />
              <span className="gift-bow r" />
            </motion.span>
            <span className="gift-body" aria-hidden="true" />

            <AnimatePresence>
              {lidOpen && !reduce && (
                <motion.span key={round} className="gift-burst" aria-hidden="true">
                  {burst.map((b, i) => (
                    <motion.span
                      key={i}
                      className="gift-spark"
                      initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                      animate={{ x: b.x, y: b.y, scale: [0, 1.2, 0.4], opacity: [1, 1, 0] }}
                      transition={{ duration: 1.1, delay: 0.1 + b.d, ease: 'easeOut' }}
                    >
                      ✦
                    </motion.span>
                  ))}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>

        <div className="surprise-message" aria-live="polite">
          <AnimatePresence mode="wait">
            {msg !== null && lidOpen && (
              <motion.blockquote
                key={round}
                className="surprise-card glass-card"
                initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                <Sparkles size={18} strokeWidth={1.5} className="surprise-icon" aria-hidden="true" />
                <p>“{messages[msg]}”</p>
              </motion.blockquote>
            )}
          </AnimatePresence>
        </div>

        <motion.button
          type="button"
          className="btn-celestial"
          onClick={reveal}
          whileTap={{ scale: 0.97 }}
        >
          <Gift size={17} strokeWidth={1.6} />
          {msg === null ? content.surprise.button : content.surprise.again}
        </motion.button>
      </div>
    </Section>
  )
}
