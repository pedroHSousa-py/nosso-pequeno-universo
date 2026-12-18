import { motion } from 'framer-motion'
import { content } from '../content.js'

/** Estrutura comum das seções: rótulo, título, subtítulo e revelação suave ao rolar. */
export default function Section({ id, eyebrow, title, subtitle, hint, className = '', children, headExtra }) {
  return (
    <section id={id} className={`section ${className}`} aria-labelledby={`${id}-title`}>
      <div className="section-inner">
        <motion.header
          className="section-head"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h2 id={`${id}-title`} className="section-title">{title}</h2>
          {subtitle && <p className="section-subtitle">{subtitle}</p>}
          {hint && <PlaceholderHint>{hint}</PlaceholderHint>}
          {headExtra}
        </motion.header>
        {children}
      </div>
    </section>
  )
}

export function PlaceholderHint({ children = 'Exemplo — personalize em src/content.js' }) {
  if (!content.showPlaceholderHints) return null
  return (
    <span className="placeholder-hint">
      <span aria-hidden="true">✎</span> {children}
    </span>
  )
}

/** Revela um bloco quando ele entra na tela. */
export function Reveal({ children, delay = 0, y = 24, className, as = 'div' }) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  )
}
