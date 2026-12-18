import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, animate, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Music, Pause, Play, RotateCcw } from 'lucide-react'
import { content, fillNames } from '../content.js'
import { asset } from '../utils/asset.js'
import { parseDate } from '../utils/time.js'
import FloatingHearts, { HeartShape } from './FloatingHearts.jsx'

const ease = [0.22, 1, 0.36, 1]
const num = new Intl.NumberFormat('pt-BR')

/** Texto que entra subindo, depois de "d" segundos. */
function T({ as = 'p', d = 0, className, children }) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 34 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, delay: 0.2 + d, ease }}
    >
      {children}
    </Tag>
  )
}

function Rings() {
  return (
    <div className="st-rings" aria-hidden="true">
      {[0, 1, 2, 3, 4, 5].map((i) => <span key={i} style={{ '--i': i }} />)}
    </div>
  )
}

function Img({ slide }) {
  return <img src={asset(slide.photo)} alt={slide.alt} style={{ objectPosition: slide.focus }} draggable="false" />
}

function CountUp({ to, d = 0 }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  useEffect(() => {
    const write = (v) => { if (ref.current) ref.current.textContent = num.format(Math.round(v)) }
    if (reduce) {
      write(to)
      return undefined
    }
    write(0)
    const run = animate(0, to, { duration: 2, delay: 0.3 + d, ease: 'easeOut', onUpdate: write })
    return () => run.stop()
  }, [to, d, reduce])
  return <span ref={ref} />
}

function useTogether() {
  const [ms] = useState(() => {
    const start = parseDate(content.relationshipStart)
    return start ? Math.max(0, Date.now() - start.getTime()) : 0
  })
  return { days: Math.floor(ms / 864e5), hours: Math.floor(ms / 36e5), minutes: Math.floor(ms / 6e4) }
}

function Cover({ slide, music, onNext }) {
  const from = parseDate(content.relationshipStart)?.getFullYear()
  return (
    <>
      <Rings />
      <div className="st-body center">
        <T className="st-kicker">{fillNames(slide.kicker)}</T>
        <T as="h2" className="st-huge" d={0.2}>{slide.title}</T>
        <T className="st-years" d={0.45}>{from} — {new Date().getFullYear()}</T>
        <T className="st-text" d={0.6}>{fillNames(slide.text)}</T>
        <T as="div" className="st-actions" d={0.85}>
          <button type="button" className="st-btn" onClick={() => { if (!music.playing) music.play(); onNext() }}>
            <Music size={18} aria-hidden="true" /> {slide.withMusic}
          </button>
          <button type="button" className="st-btn ghost" onClick={onNext}>{slide.noMusic}</button>
        </T>
      </div>
    </>
  )
}

function Numbers({ slide }) {
  const t = useTogether()
  return (
    <>
      <Rings />
      <div className="st-body">
        <T className="st-lead">{slide.title}</T>
        <T className="st-number" d={0.25}><CountUp to={t.days} d={0.2} /></T>
        <T className="st-lead" d={0.4}>dias.</T>
        <T as="div" className="st-stats" d={1.8}>
          <p><strong><CountUp to={t.hours} d={1.6} /></strong> horas</p>
          <p><strong><CountUp to={t.minutes} d={1.6} /></strong> minutos</p>
        </T>
        <T className="st-text" d={2.8}>{slide.text}</T>
      </div>
    </>
  )
}

function Ticket({ slide }) {
  return (
    <div className="st-body">
      <T className="st-kicker">{slide.kicker}</T>
      <T as="h2" className="st-big" d={0.2}>{slide.title}</T>
      <T className="st-text" d={0.8}>{slide.text}</T>
      <motion.dl
        className="st-ticket"
        initial={{ opacity: 0, y: 90, rotate: 8 }}
        animate={{ opacity: 1, y: 0, rotate: -3 }}
        transition={{ duration: 0.9, delay: 2, ease }}
      >
        {slide.ticket.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
      </motion.dl>
    </div>
  )
}

function PhotoStory({ slide }) {
  return (
    <>
      <div className={`st-photo ${slide.half ? 'half' : ''}`}><Img slide={slide} /></div>
      <div className="st-body bottom">
        <T className="st-kicker">{slide.kicker}</T>
        <T as="h2" className="st-huge" d={0.25}>{slide.title}</T>
        <T className="st-text" d={0.9}>{slide.text}</T>
      </div>
    </>
  )
}

function Quote({ slide }) {
  return (
    <>
      <FloatingHearts count={18} rise={760} />
      <div className="st-body">
        <T className="st-kicker">{slide.kicker}</T>
        <motion.h2
          className="st-huge"
          initial={{ opacity: 0, scale: 0.5, rotate: -8 }}
          animate={{ opacity: 1, scale: 1, rotate: -3 }}
          transition={{ type: 'spring', stiffness: 160, damping: 12, delay: 0.7 }}
        >
          {slide.title}
        </motion.h2>
        <T className="st-text" d={1.6}>{slide.text}</T>
      </div>
    </>
  )
}

/** Lista tipo "top 5", com ou sem fotinhos. Revela do último para o primeiro. */
function Top({ slide }) {
  return (
    <div className="st-body">
      <T className="st-kicker">{slide.kicker}</T>
      <T as="h2" className="st-big" d={0.15}>{slide.title}</T>
      <ol className="st-top">
        {slide.items.map((it, i) => (
          <motion.li
            key={it.text}
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.7 + (slide.items.length - 1 - i) * 0.5, ease }}
          >
            <span className="st-rank">{i + 1}</span>
            {it.photo && <img src={asset(it.photo)} alt="" style={{ objectPosition: it.focus }} draggable="false" />}
            <span>{it.text}</span>
          </motion.li>
        ))}
      </ol>
    </div>
  )
}

function Song({ slide, music }) {
  return (
    <div className="st-body center">
      <T className="st-kicker">{slide.kicker}</T>
      <motion.div
        className={`st-disc ${music.playing ? 'spin' : ''}`}
        initial={{ opacity: 0, scale: 0.4 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.4, ease }}
      >
        <Img slide={slide} />
      </motion.div>
      <T as="h2" className="st-big" d={0.7}>{slide.title}</T>
      <T className="st-lead" d={0.85}>{slide.artist}</T>
      <T className="st-text" d={1.2}>{slide.text}</T>
      <T as="div" className="st-actions" d={1.5}>
        <button type="button" className="st-btn" onClick={music.toggle}>
          {music.playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
          {music.playing ? 'Pausar' : 'Tocar a nossa música'}
        </button>
      </T>
    </div>
  )
}

function Anime({ slide }) {
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const t = window.setTimeout(() => setShown(true), 2600)
    return () => window.clearTimeout(t)
  }, [])
  if (!shown) {
    return (
      <>
        <Rings />
        <div className="st-body center">
          <T as="h2" className="st-big">{slide.question}</T>
          <motion.p
            className="st-mark"
            aria-hidden="true"
            animate={{ scale: [1, 1.2, 1], rotate: [0, -9, 9, 0] }}
            transition={{ duration: 0.7, repeat: Infinity }}
          >
            ?
          </motion.p>
        </div>
      </>
    )
  }
  return (
    <>
      <PhotoStory slide={slide} />
      <AnimatePresence>
        <motion.span
          className="st-flash"
          aria-hidden="true"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.9 }}
        />
      </AnimatePresence>
    </>
  )
}

function Letter({ slide, onNext }) {
  const { letter } = content
  return (
    <div className="st-body letter">
      <T className="st-kicker">{fillNames(slide.kicker)}</T>
      <motion.article
        className="st-letter"
        data-free
        tabIndex={0}
        aria-label="Carta"
        initial={{ opacity: 0, y: 120 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.4, ease }}
      >
        <p className="st-greeting">{fillNames(letter.greeting)}</p>
        {letter.paragraphs.map((p) => <p key={p}>{fillNames(p)}</p>)}
        <p className="st-closing">{fillNames(letter.closing)}</p>
        <p className="st-sign">{fillNames(letter.signature)}</p>
      </motion.article>
      <button type="button" className="st-btn" onClick={onNext}>
        {slide.button} <ArrowRight size={18} aria-hidden="true" />
      </button>
    </div>
  )
}

function Summary({ slide, onFinish, onRestart }) {
  const t = useTogether()
  return (
    <div className="st-body center">
      <motion.div
        className="st-card"
        initial={{ opacity: 0, rotateY: 70, scale: 0.8 }}
        animate={{ opacity: 1, rotateY: 0, scale: 1 }}
        transition={{ duration: 1, delay: 0.2, ease }}
      >
        <Img slide={slide} />
        <h2>{content.names.his} <HeartShape size={20} color="#d4487f" /> {content.names.hers}</h2>
        <dl>
          <div><dt>Dias juntos</dt><dd>{num.format(t.days)}</dd></div>
          {slide.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
      </motion.div>
      <T className="st-text" d={0.9}>{slide.text}</T>
      <T as="div" className="st-actions" d={1.2}>
        <button type="button" className="st-btn" onClick={onFinish}>
          {slide.button} <ArrowRight size={18} aria-hidden="true" />
        </button>
        <button type="button" className="st-btn ghost" onClick={onRestart}>
          <RotateCcw size={16} aria-hidden="true" /> {slide.again}
        </button>
      </T>
    </div>
  )
}

export const slideViews = {
  capa: Cover,
  numeros: Numbers,
  ingresso: Ticket,
  foto: PhotoStory,
  frase: Quote,
  top: Top,
  musica: Song,
  anime: Anime,
  carta: Letter,
  resumo: Summary,
}
