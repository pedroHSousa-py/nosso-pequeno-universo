import { motion, useReducedMotion } from 'framer-motion'
import Moon from './Moon.jsx'
import { content, fillNames } from '../content.js'
import './Intro.css'

/**
 * A PORTA DO NOSSO UNIVERSO — abertura cinematográfica.
 * Ao entrar, o conteúdo "passa" pela câmera enquanto o céu entra em velocidade de dobra.
 */
export default function Intro({ leaving, onEnter }) {
  const reduce = useReducedMotion()
  const words = content.intro.phrase.split(' ')

  const warpOut = reduce
    ? { opacity: 0 }
    : { opacity: 0, scale: 2.6, filter: 'blur(14px)' }

  return (
    <motion.section
      className="intro"
      aria-label="Abertura"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: reduce ? 0.3 : 0.6 } }}
    >
      <div className="intro-vignette" aria-hidden="true" />

      <motion.div
        className="intro-moon"
        initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.6, y: 40 }}
        animate={
          leaving
            ? reduce
              ? { opacity: 0 }
              : { opacity: 0, scale: 5, y: -80, transition: { duration: 1.6, ease: [0.6, 0, 0.2, 1] } }
            : { opacity: 1, scale: 1, y: 0, transition: { duration: 2.2, ease: [0.22, 1, 0.36, 1] } }
        }
      >
        <Moon size="var(--intro-moon)" />
      </motion.div>

      <motion.div
        className="intro-content"
        animate={leaving ? warpOut : { opacity: 1, scale: 1, filter: 'blur(0px)' }}
        transition={{ duration: leaving ? (reduce ? 0.4 : 1.3) : 0.6, ease: [0.6, 0, 0.2, 1] }}
      >
        <motion.p
          className="intro-eyebrow"
          initial={{ opacity: 0, letterSpacing: '0.6em' }}
          animate={{ opacity: 1, letterSpacing: '0.38em' }}
          transition={{ duration: 2, delay: 0.6 }}
        >
          {content.intro.eyebrow}
        </motion.p>

        <h1 className="intro-phrase">
          {words.map((word, i) => (
            <motion.span
              key={i}
              className="intro-word"
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1.1, delay: 1 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              {word}{' '}
            </motion.span>
          ))}
        </h1>

        <motion.div
          className="intro-actions"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1.4 + words.length * 0.12 }}
        >
          <motion.button
            type="button"
            className="btn-celestial intro-btn"
            onClick={onEnter}
            disabled={leaving}
            whileHover={reduce ? undefined : { scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            {content.intro.button}
          </motion.button>
          <p className="intro-dedication">{fillNames(content.intro.dedication)}</p>
        </motion.div>
      </motion.div>

      {/* clarão ao atravessar a galáxia */}
      {leaving && !reduce && (
        <motion.div
          className="intro-flash"
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.2 }}
          animate={{ opacity: [0, 0.9, 0], scale: [0.2, 1.4, 2.4] }}
          transition={{ duration: 1.7, times: [0, 0.65, 1], ease: 'easeInOut' }}
        />
      )}
    </motion.section>
  )
}
