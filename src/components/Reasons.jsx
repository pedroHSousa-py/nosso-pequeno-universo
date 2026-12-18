import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Shuffle, X, Sparkles } from 'lucide-react'
import Section from './Section.jsx'
import { content } from '../content.js'
import { seeded } from '../utils/random.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { useMediaQuery } from '../hooks/useMediaQuery.js'
import { useScrollLock } from '../hooks/useScrollLock.js'
import './Reasons.css'

/** Distribui as estrelas numa grade com variação (nunca ficam umas sobre as outras). */
function layoutStars(count, cols, seed) {
  const rnd = seeded(seed)
  const rows = Math.ceil(count / cols)
  const cells = Array.from({ length: rows * cols }, (_, i) => i)
  // embaralha as células e usa as primeiras "count"
  for (let i = cells.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1))
    ;[cells[i], cells[j]] = [cells[j], cells[i]]
  }
  return cells
    .slice(0, count)
    .sort((a, b) => a - b)
    .map((cell, i) => {
      const r = Math.floor(cell / cols)
      const c = cell % cols
      return {
        x: ((c + 0.25 + rnd() * 0.5) / cols) * 100,
        y: ((r + 0.25 + rnd() * 0.5) / rows) * 100,
        size: 9 + rnd() * 9,
        delay: rnd() * 4,
        dur: 2.4 + rnd() * 3,
        n: i,
      }
    })
}

function Sparkle({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12C6.2 11.4 11.4 6.2 12 0z" fill="currentColor" />
    </svg>
  )
}

export default function Reasons() {
  const items = content.reasons.items
  const reduce = useReducedMotion()
  const narrow = useMediaQuery('(max-width: 699px)')
  const [visited, setVisited] = useLocalStorage('motivos-lidos', [])
  const [current, setCurrent] = useState(null)
  const lastFocus = useRef(null)
  const closeRef = useRef(null)
  useScrollLock(current !== null)

  const cols = narrow ? 7 : 12
  const stars = useMemo(() => layoutStars(items.length, cols, narrow ? 7 : 12), [items.length, cols, narrow])
  const rows = Math.ceil(items.length / cols)
  const visitedSet = useMemo(() => new Set(visited), [visited])

  const open = useCallback(
    (i) => {
      if (current === null) lastFocus.current = document.activeElement
      setCurrent(i)
      setVisited((v) => (v.includes(i) ? v : [...v, i]))
    },
    [current, setVisited],
  )

  const close = useCallback(() => {
    setCurrent(null)
    window.setTimeout(() => lastFocus.current?.focus?.(), 50)
  }, [])

  const randomStar = useCallback(() => {
    const unseen = items.map((_, i) => i).filter((i) => !visitedSet.has(i) && i !== current)
    const pool = unseen.length ? unseen : items.map((_, i) => i).filter((i) => i !== current)
    open(pool[Math.floor(Math.random() * pool.length)])
  }, [items, visitedSet, current, open])

  useEffect(() => {
    if (current === null) return
    closeRef.current?.focus()
    const onKey = (e) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [current, close])

  // linhas da "nossa constelação": ligam as estrelas na ordem em que foram descobertas
  const path = visited
    .filter((i) => stars[i])
    .map((i) => `${stars[i].x},${stars[i].y}`)
    .join(' ')

  const all = visited.length >= items.length

  return (
    <Section
      id="motivos"
      className="reasons-section"
      eyebrow={content.reasons.eyebrow}
      title={content.reasons.title}
      subtitle={content.reasons.subtitle}
    >
      <div className="reasons-toolbar">
        <p className="reasons-progress" aria-live="polite">
          <Sparkles size={15} strokeWidth={1.6} aria-hidden="true" />
          {all ? 'Você acendeu todas as estrelas ♡' : `${visited.length} de ${items.length} estrelas acesas`}
        </p>
        <button type="button" className="btn-ghost" onClick={randomStar}>
          <Shuffle size={16} strokeWidth={1.6} /> Uma estrela ao acaso
        </button>
      </div>

      <div
        className="reasons-sky"
        style={{ aspectRatio: `${cols} / ${rows * (narrow ? 0.9 : 0.95)}` }}
        role="group"
        aria-label={`Céu com ${items.length} estrelas. Cada uma guarda um motivo.`}
      >
        <svg className="reasons-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {visited.length > 1 && (
            <polyline points={path} fill="none" stroke="url(#lineGrad)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          )}
          <defs>
            <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#B9A0E8" stopOpacity="0.55" />
              <stop offset="1" stopColor="#F1B8D4" stopOpacity="0.55" />
            </linearGradient>
          </defs>
        </svg>

        {stars.map((s, i) => {
          const lit = visitedSet.has(i)
          const active = current === i
          return (
            <motion.button
              key={i}
              type="button"
              className={`reason-star ${lit ? 'is-lit' : ''} ${active ? 'is-active' : ''}`}
              style={{ left: `${s.x}%`, top: `${s.y}%` }}
              onClick={() => open(i)}
              aria-label={`Motivo ${i + 1}${lit ? ' (já descoberto)' : ''}`}
              whileHover={reduce ? undefined : { scale: 1.35 }}
              whileTap={{ scale: 0.85 }}
            >
              <motion.span
                className="reason-star-glyph"
                animate={reduce ? undefined : { opacity: lit ? [0.85, 1, 0.85] : [0.35, 1, 0.35], scale: [0.85, 1.08, 0.85] }}
                transition={{ duration: s.dur, delay: s.delay, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Sparkle size={lit ? s.size + 4 : s.size} />
              </motion.span>
            </motion.button>
          )
        })}
      </div>

      {visited.length > 0 && (
        <p className="reasons-reset">
          <button type="button" className="btn-link" onClick={() => setVisited([])}>
            Apagar as estrelas e recomeçar
          </button>
        </p>
      )}

      {createPortal(
        <AnimatePresence>
          {current !== null && (
            <motion.div
              className="reason-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={(e) => e.target === e.currentTarget && close()}
            >
              <motion.div
                key={current}
                className="reason-card glass-card"
                role="dialog"
                aria-modal="true"
                aria-labelledby="reason-num"
                initial={{ opacity: 0, scale: 0.6, rotate: -4, y: 30 }}
                animate={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
                exit={{ opacity: 0, scale: 0.85, y: 10 }}
                transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              >
                <motion.div
                  className="reason-card-star"
                  aria-hidden="true"
                  initial={{ scale: 0, rotate: -90 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.1, type: 'spring', stiffness: 200, damping: 12 }}
                >
                  <Sparkle size={34} />
                </motion.div>
                <p id="reason-num" className="reason-num">
                  Motivo nº {current + 1} <span>de {items.length}</span>
                </p>
                <motion.p
                  className="reason-text"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                >
                  {items[current]}
                </motion.p>
                <div className="reason-actions">
                  <button type="button" className="btn-celestial small" onClick={randomStar}>
                    <Shuffle size={15} /> Outra estrela
                  </button>
                  <button ref={closeRef} type="button" className="btn-ghost" onClick={close}>
                    <X size={15} /> Fechar
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </Section>
  )
}
