import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Section, { Reveal } from './Section.jsx'
import { content } from '../content.js'
import { calendarDiff, parseDate } from '../utils/time.js'
import './Counter.css'

const UNITS = [
  { key: 'years', one: 'ano', many: 'anos' },
  { key: 'months', one: 'mês', many: 'meses' },
  { key: 'days', one: 'dia', many: 'dias' },
  { key: 'hours', one: 'hora', many: 'horas' },
  { key: 'minutes', one: 'minuto', many: 'minutos' },
  { key: 'seconds', one: 'segundo', many: 'segundos' },
]

const dateFmt = new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' })
const numFmt = new Intl.NumberFormat('pt-BR')

export default function Counter() {
  const start = useMemo(() => parseDate(content.relationshipStart), [])
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(id)
  }, [])

  const t = start ? calendarDiff(start, now) : null
  const totalDays = start ? Math.max(0, Math.floor((now - start) / 86400000)) : 0
  const isExample = content.relationshipStart === '2020-01-01T00:00:00'

  return (
    <Section
      id="tempo"
      className="counter-section"
      eyebrow={content.counter.eyebrow}
      title={content.counter.title}
      hint={isExample ? 'Data de exemplo — configure relationshipStart em src/content.js' : null}
    >
      {!start ? (
        <p className="counter-error" role="alert">
          A data em <code>relationshipStart</code> não é válida. Use o formato AAAA-MM-DDTHH:MM:SS.
        </p>
      ) : (
        <>
          <Reveal className="counter-grid" y={30}>
            {UNITS.map((u, i) => {
              const value = t[u.key]
              return (
                <div key={u.key} className="counter-tile glass-card" style={{ '--i': i }}>
                  <span className="counter-star" aria-hidden="true">✦</span>
                  <span className="counter-value" aria-hidden="true">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={value}
                        initial={{ y: '60%', opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: '-60%', opacity: 0 }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      >
                        {String(value).padStart(2, '0')}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                  <span className="counter-label" aria-hidden="true">{value === 1 ? u.one : u.many}</span>
                </div>
              )
            })}
          </Reveal>

          {/* versão para leitores de tela, sem anunciar a cada segundo */}
          <p className="sr-only">
            Juntos há {t.years} anos, {t.months} meses e {t.days} dias.
          </p>

          <Reveal className="counter-foot" delay={0.2}>
            <p className="counter-phrase">“{content.counter.phrase}”</p>
            <p className="counter-since">
              Desde {dateFmt.format(start)} · {numFmt.format(totalDays)} dias de nós
            </p>
          </Reveal>
        </>
      )}
    </Section>
  )
}
