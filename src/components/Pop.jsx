import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { RotateCcw, Sparkles } from 'lucide-react'
import Section, { Reveal } from './Section.jsx'
import PopScene from './PopScene.jsx'
import { HeartShape } from './FloatingHearts.jsx'
import { content } from '../content.js'
import { asset } from '../utils/asset.js'
import './Pop.css'

const STEP = 750 // duração de cada frase do suspense (ms)

const burst = Array.from({ length: 12 }, (_, i) => {
  const a = (i / 12) * Math.PI * 2
  return { x: Math.cos(a) * 150, y: Math.sin(a) * 180, size: 14 + (i % 3) * 6 }
})

function PopCard({ item, suspense, button, again }) {
  const reduce = useReducedMotion()
  const [phase, setPhase] = useState('closed') // closed → suspense → open
  const [step, setStep] = useState(0)
  const resultRef = useRef(null)

  useEffect(() => {
    if (phase !== 'suspense') return undefined
    const last = step >= suspense.length - 1
    const t = window.setTimeout(
      () => (last ? setPhase('open') : setStep((s) => s + 1)),
      reduce ? 350 : STEP,
    )
    return () => window.clearTimeout(t)
  }, [phase, step, suspense.length, reduce])

  // leva o foco para o resultado (o botão que foi tocado some)
  useEffect(() => {
    if (phase === 'open') resultRef.current?.focus({ preventScroll: true })
  }, [phase])

  const start = () => {
    setStep(0)
    setPhase('suspense')
  }

  return (
    <div className={`pop-card ${phase}`}>
      <AnimatePresence mode="wait" initial={false}>
        {phase !== 'open' ? (
          <motion.div
            key="back"
            className="pop-face pop-back"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { rotateY: 90, scale: 1.05 }}
            transition={{ duration: 0.28, ease: 'easeIn' }}
          >
            <motion.span
              className="pop-mark"
              aria-hidden="true"
              animate={
                phase === 'suspense' && !reduce
                  ? { rotate: [0, -10, 10, -10, 0], scale: [1, 1.18, 1] }
                  : { rotate: 0, scale: 1 }
              }
              transition={phase === 'suspense' ? { duration: 0.5, repeat: Infinity } : { duration: 0.3 }}
            >
              ?
            </motion.span>
            <h3 className="pop-question">{item.question}</h3>
            <div className="pop-action" aria-live="polite">
              {phase === 'closed' ? (
                <button type="button" className="btn-celestial" onClick={start} aria-label={`${button}: ${item.question}`}>
                  <Sparkles size={16} strokeWidth={1.6} aria-hidden="true" /> {button}
                </button>
              ) : (
                <p className="pop-suspense">{suspense[step]}</p>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="front"
            ref={resultRef}
            tabIndex={-1}
            className="pop-face pop-front"
            initial={reduce ? { opacity: 0 } : { rotateY: -90, scale: 1.05 }}
            animate={reduce ? { opacity: 1 } : { rotateY: 0, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="pop-picture">
              {item.photo ? (
                <img src={asset(item.photo)} alt={item.alt || item.answer} style={{ objectPosition: item.focus }} />
              ) : item.scene ? (
                <PopScene name={item.scene} />
              ) : (
                <div className="pop-panel" aria-hidden="true">
                  <span className="pop-panel-hearts">
                    <HeartShape size={64} color="#F1B8D4" />
                    <HeartShape size={46} color="#B9A0E8" />
                  </span>
                  <span className="pop-panel-title">{item.work}</span>
                </div>
              )}
              {!reduce && (
                <motion.span
                  className="pop-flash"
                  aria-hidden="true"
                  initial={{ opacity: 1 }}
                  animate={{ opacity: 0 }}
                  transition={{ duration: 1.1, delay: 0.15 }}
                />
              )}
            </div>
            <div className="pop-text">
              <p className="pop-work">{item.work}</p>
              <h3 className="pop-answer">{item.answer}</h3>
              <p className="pop-caption">{item.caption}</p>
              <button type="button" className="pop-again" onClick={() => setPhase('closed')} aria-label={`${again}: ${item.question}`}>
                <RotateCcw size={14} strokeWidth={1.8} aria-hidden="true" /> {again}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {phase === 'open' && !reduce && (
        <span className="pop-burst" aria-hidden="true">
          {burst.map((b, i) => (
            <motion.span
              key={i}
              initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
              animate={{ x: b.x, y: b.y, scale: [0, 1.3, 0.6], opacity: [1, 1, 0] }}
              transition={{ duration: 1.3, delay: 0.3 + i * 0.015, ease: 'easeOut' }}
            >
              <HeartShape size={b.size} color={i % 2 ? '#B9A0E8' : '#F1B8D4'} />
            </motion.span>
          ))}
        </span>
      )}
    </div>
  )
}

export default function Pop() {
  const { eyebrow, title, subtitle, items, suspense, button, again } = content.pop
  return (
    <Section id="pop" className="pop-section" eyebrow={eyebrow} title={title} subtitle={subtitle}>
      <div className="pop-grid">
        {items.map((item, i) => (
          <Reveal key={item.question} delay={i * 0.12} className="pop-slot">
            <PopCard item={item} suspense={suspense} button={button} again={again} />
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
