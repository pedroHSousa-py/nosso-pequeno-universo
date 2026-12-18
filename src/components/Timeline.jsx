import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import Section from './Section.jsx'
import { content } from '../content.js'
import { asset } from '../utils/asset.js'
import './Timeline.css'

export default function Timeline() {
  const { events } = content.timeline
  const listRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 75%', 'end 60%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, restDelta: 0.001 })
  const hasPlaceholder = events.some((e) => e.isPlaceholder)

  return (
    <Section
      id="historia"
      className="timeline-section"
      eyebrow={content.timeline.eyebrow}
      title={content.timeline.title}
      subtitle={content.timeline.subtitle}
      hint={hasPlaceholder ? 'Datas e textos de exemplo — escreva a história de vocês em src/content.js' : null}
    >
      <div className="timeline" ref={listRef}>
        <span className="timeline-line" aria-hidden="true">
          <motion.span className="timeline-line-fill" style={{ scaleY: progress }} />
        </span>

        <ol className="timeline-list">
        {events.map((ev, i) => {
          const side = i % 2 === 0 ? 'left' : 'right'
          return (
            <li key={i} className={`timeline-item ${side}`}>
              <motion.span
                className="timeline-node"
                aria-hidden="true"
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                ✦
              </motion.span>
              <motion.article
                className="timeline-card glass-card"
                initial={{ opacity: 0, x: side === 'left' ? -36 : 36, y: 20 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="timeline-date">{ev.date}</p>
                <h3 className="timeline-title">{ev.title}</h3>
                {ev.photo && (
                  <div className="timeline-photo">
                    <img src={asset(ev.photo)} alt={`Foto: ${ev.title}`} style={{ objectPosition: ev.photoFocus }} loading="lazy" decoding="async" />
                  </div>
                )}
                <p className="timeline-desc">{ev.description}</p>
              </motion.article>
            </li>
          )
        })}
        </ol>
      </div>
    </Section>
  )
}
