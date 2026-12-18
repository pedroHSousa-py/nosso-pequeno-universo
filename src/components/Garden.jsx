import { useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Section, { PlaceholderHint } from './Section.jsx'
import Flower from './Flower.jsx'
import { content } from '../content.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import './Garden.css'

const heights = [150, 190, 135, 175, 205, 145, 185, 140, 200, 160, 130, 180]

function Fireflies({ count = 16 }) {
  const reduce = useReducedMotion()
  const flies = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        left: 4 + Math.random() * 92,
        top: 6 + Math.random() * 70,
        dx: (Math.random() - 0.5) * 70,
        dy: (Math.random() - 0.5) * 50,
        dur: 6 + Math.random() * 6,
        delay: Math.random() * 4,
        size: 3 + Math.random() * 3,
      })),
    [count],
  )
  return (
    <div className="fireflies" aria-hidden="true">
      {flies.map((f, i) => (
        <motion.span
          key={i}
          className="firefly"
          style={{ left: `${f.left}%`, top: `${f.top}%`, width: f.size, height: f.size }}
          animate={
            reduce
              ? { opacity: 0.7 }
              : { x: [0, f.dx, f.dx * 0.3, 0], y: [0, f.dy, -f.dy * 0.6, 0], opacity: [0.15, 1, 0.4, 0.15] }
          }
          transition={{ duration: f.dur, delay: f.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  )
}

export default function Garden() {
  const { flowers } = content.garden
  const [active, setActive] = useState(null)
  const [opened, setOpened] = useLocalStorage('flores-abertas', [])

  const pick = (i) => {
    setActive(i)
    setOpened((o) => (o.includes(i) ? o : [...o, i]))
  }

  const current = active !== null ? flowers[active] : null

  return (
    <Section
      id="jardim"
      className="garden-section"
      eyebrow={content.garden.eyebrow}
      title={content.garden.title}
      subtitle={content.garden.subtitle}
    >
      <div className="garden">
        <div className="garden-sky" aria-hidden="true">
          <span className="garden-moonglow" />
        </div>
        <Fireflies />

        <div className="garden-message" aria-live="polite">
          <AnimatePresence mode="wait">
            {current ? (
              <motion.div
                key={active}
                className="garden-card glass-card"
                initial={{ opacity: 0, y: 16, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.98 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="garden-kind">
                  <span aria-hidden="true">✿</span> {current.kind}
                </p>
                <p className="garden-text">{current.message}</p>
                {current.isPlaceholder && <PlaceholderHint>Lembrança para escrever em src/content.js</PlaceholderHint>}
              </motion.div>
            ) : (
              <motion.p
                key="prompt"
                className="garden-prompt"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                Toque em uma flor para ela florescer
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <div className="garden-bed">
          {flowers.map((f, i) => (
            <motion.div
              key={i}
              className="garden-slot"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{ duration: 0.9, delay: (i % 6) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <Flower
                index={i}
                height={heights[i % heights.length]}
                opened={opened.includes(i)}
                active={active === i}
                onClick={() => pick(i)}
                label={`Flor ${i + 1}: ${f.kind}`}
              />
            </motion.div>
          ))}
        </div>
        <div className="garden-ground" aria-hidden="true" />
      </div>
      <p className="garden-count">
        {opened.length} de {flowers.length} flores desabrochadas
      </p>
    </Section>
  )
}
