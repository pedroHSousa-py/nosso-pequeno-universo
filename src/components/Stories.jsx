import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Pause, Play, Volume2, VolumeX, X } from 'lucide-react'
import { content } from '../content.js'
import { asset } from '../utils/asset.js'
import { slideViews } from './StorySlides.jsx'
import './Stories.css'

const TAP_MS = 260 // mais que isso é "segurar para pausar"

/** Retrospectiva em formato de stories: toque avança, segurar pausa, setas no teclado. */
export default function Stories({ music, onFinish }) {
  const { slides } = content.stories
  const reduce = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false) // botão de pausa
  const [held, setHeld] = useState(false) // dedo na tela
  const [hidden, setHidden] = useState(false) // aba em segundo plano
  const press = useRef(null)

  const slide = slides[index]
  const last = slides.length - 1
  const stopped = paused || held || hidden
  // sem "seconds" a tela espera um toque; com movimento reduzido nada avança sozinho
  const timed = Boolean(slide.seconds) && !reduce

  const next = useCallback(() => setIndex((i) => Math.min(last, i + 1)), [last])
  const prev = useCallback(() => setIndex((i) => Math.max(0, i - 1)), [])
  const restart = useCallback(() => setIndex(0), [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') next()
      else if (e.key === 'ArrowLeft') prev()
      else if (e.key === ' ' && !e.target.closest?.('button, [data-free]')) {
        e.preventDefault()
        setPaused((p) => !p)
      }
    }
    const onVisibility = () => setHidden(document.hidden)
    window.addEventListener('keydown', onKey)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [next, prev])

  // deixa as fotos carregadas para não piscar
  useEffect(() => {
    slides.forEach((s) => {
      if (s.photo) new Image().src = asset(s.photo)
    })
  }, [slides])

  const onPointerDown = (e) => {
    if (e.button > 0 || e.target.closest('button, [data-free]')) return
    press.current = e.timeStamp
    setHeld(true)
  }
  const onPointerUp = (e) => {
    if (press.current === null) return
    const quick = e.timeStamp - press.current < TAP_MS
    press.current = null
    setHeld(false)
    if (!quick) return
    const box = e.currentTarget.getBoundingClientRect()
    if (e.clientX - box.left < box.width * 0.3) prev()
    else next()
  }
  const cancelPress = () => {
    press.current = null
    setHeld(false)
  }

  const View = slideViews[slide.kind]

  return (
    <motion.section
      className="stories"
      aria-label="Nossa retrospectiva"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      <button type="button" className="story-arrow" onClick={prev} disabled={index === 0} aria-label="Tela anterior">
        <ChevronLeft size={26} strokeWidth={1.6} />
      </button>

      <div
        className="story-stage"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerLeave={cancelPress}
        onPointerCancel={cancelPress}
        onContextMenu={(e) => e.preventDefault()}
      >
        <AnimatePresence initial={false}>
          <motion.div
            key={index}
            className={`story-slide tone-${slide.tone}`}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <View slide={slide} music={music} onNext={next} onFinish={onFinish} onRestart={restart} />
          </motion.div>
        </AnimatePresence>

        <div className={`story-top ${['rosa', 'lavanda'].includes(slide.tone) ? 'on-light' : ''}`}>
          <div className="story-bars" aria-hidden="true">
            {slides.map((s, i) => (
              <span key={i} className="story-bar">
                {i < index && <span className="full" />}
                {i === index && (
                  <span
                    className={timed ? 'run' : 'full'}
                    style={timed
                      ? { animationDuration: `${slide.seconds}s`, animationPlayState: stopped ? 'paused' : 'running' }
                      : undefined}
                    onAnimationEnd={timed ? next : undefined}
                  />
                )}
              </span>
            ))}
          </div>
          <div className="story-tools">
            <span className="story-brand">
              <span className="story-moon" aria-hidden="true" /> {content.names.his} e {content.names.hers}
            </span>
            {timed && (
              <button type="button" onClick={() => setPaused((p) => !p)} aria-label={paused ? 'Continuar' : 'Pausar'}>
                {paused ? <Play size={19} /> : <Pause size={19} />}
              </button>
            )}
            <button type="button" onClick={music.toggle} aria-label={music.playing ? 'Pausar música' : 'Tocar música'}>
              {music.playing ? <Volume2 size={19} /> : <VolumeX size={19} />}
            </button>
            <button type="button" onClick={onFinish} aria-label="Pular a retrospectiva">
              <X size={21} />
            </button>
          </div>
        </div>
        <p className="sr-only" aria-live="polite">Tela {index + 1} de {slides.length}</p>
      </div>

      <button type="button" className="story-arrow" onClick={next} disabled={index === last} aria-label="Próxima tela">
        <ChevronRight size={26} strokeWidth={1.6} />
      </button>
    </motion.section>
  )
}
