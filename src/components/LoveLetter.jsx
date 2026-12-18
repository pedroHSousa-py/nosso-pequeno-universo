import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Mail, PenLine, RotateCcw } from 'lucide-react'
import Section from './Section.jsx'
import FloatingHearts, { HeartShape } from './FloatingHearts.jsx'
import { content, fillNames } from '../content.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import './LoveLetter.css'

const ease = [0.22, 1, 0.36, 1]

/** Modo de edição escondido: abra o site com ?editar no fim do endereço. */
function useEditMode() {
  return useMemo(() => new URLSearchParams(window.location.search).has('editar'), [])
}

export default function LoveLetter() {
  const reduce = useReducedMotion()
  const editMode = useEditMode()
  // 'closed' → 'opening' → 'open'
  const [phase, setPhase] = useState('closed')
  const [saved, setSaved, clearSaved] = useLocalStorage('carta-editada', null)
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState('')
  const letterRef = useRef(null)

  const paragraphs = saved && Array.isArray(saved) && saved.length ? saved : content.letter.paragraphs

  useEffect(() => {
    if (phase !== 'opening') return
    const id = window.setTimeout(() => setPhase('open'), reduce ? 300 : 1700)
    return () => window.clearTimeout(id)
  }, [phase, reduce])

  // ao abrir, leva a leitura para o começo da carta
  useEffect(() => {
    if (phase !== 'open') return
    const id = window.setTimeout(() => {
      const el = letterRef.current
      if (!el) return
      const top = el.getBoundingClientRect().top
      if (top < 60 || top > window.innerHeight * 0.5) {
        el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
      }
    }, 700)
    return () => window.clearTimeout(id)
  }, [phase, reduce])

  const startEdit = () => {
    setDraft(paragraphs.join('\n\n'))
    setEditing(true)
  }
  const saveEdit = () => {
    const parts = draft.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)
    setSaved(parts.length ? parts : null)
    setEditing(false)
  }

  return (
    <Section
      id="carta"
      className="letter-section"
      eyebrow={content.letter.eyebrow}
      title={<em>{content.letter.title}</em>}
    >
      <div className="letter-stage">
        <AnimatePresence mode="wait">
          {phase !== 'open' ? (
            <motion.div
              key="envelope"
              className="envelope-wrap"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 60, scale: 0.9, transition: { duration: 0.6, ease } }}
              transition={{ duration: 0.8, ease }}
            >
              <motion.button
                type="button"
                className={`envelope ${phase === 'opening' ? 'is-opening' : ''}`}
                onClick={() => phase === 'closed' && setPhase('opening')}
                aria-label="Abrir a carta"
                disabled={phase === 'opening'}
                animate={phase === 'closed' && !reduce ? { y: [0, -6, 0], rotate: [0, -0.6, 0.6, 0] } : { y: 0, rotate: 0 }}
                transition={phase === 'closed' ? { duration: 5, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.4 }}
                whileHover={phase === 'closed' && !reduce ? { scale: 1.03 } : undefined}
                whileTap={{ scale: 0.98 }}
              >
                <span className="env-back" />
                <motion.span
                  className="env-paper"
                  animate={phase === 'opening' ? { y: '-48%' } : { y: '0%' }}
                  transition={{ duration: reduce ? 0 : 0.8, delay: reduce ? 0 : 0.75, ease }}
                >
                  <span className="env-paper-line" />
                  <span className="env-paper-line short" />
                  <span className="env-paper-line" />
                  <HeartShape size={18} color="#e79ac0" className="env-paper-heart" />
                </motion.span>
                <span className="env-front" />
                <motion.span
                  className="env-flap"
                  initial={false}
                  animate={phase === 'opening' ? { rotateX: 180, zIndex: 1 } : { rotateX: 0, zIndex: 4 }}
                  transition={{
                    rotateX: { duration: reduce ? 0 : 0.8, ease },
                    zIndex: { delay: phase === 'opening' && !reduce ? 0.4 : 0, duration: 0 },
                  }}
                />
                <motion.span
                  className="env-seal"
                  animate={phase === 'opening' ? { scale: 0, opacity: 0, rotate: -30 } : { scale: 1, opacity: 1, rotate: 0 }}
                  transition={{ duration: 0.35, ease }}
                >
                  <HeartShape size={22} color="#fde8f2" />
                </motion.span>
              </motion.button>
              <p className="envelope-hint">
                <Mail size={15} strokeWidth={1.6} aria-hidden="true" /> {content.letter.hint}
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="letter"
              ref={letterRef}
              className="letter-wrap"
              initial={{ opacity: 0, y: 60, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.96, transition: { duration: 0.5 } }}
              transition={{ duration: 1.1, ease }}
            >
              <FloatingHearts count={16} rise={700} />
              <article className="letter-paper" aria-live="polite">
                <span className="letter-corner tl" aria-hidden="true">✦</span>
                <span className="letter-corner br" aria-hidden="true">✦</span>

                {editing ? (
                  <div className="letter-editor">
                    <label htmlFor="letter-draft" className="letter-editor-label">
                      Escreva a carta. Deixe uma linha em branco entre os parágrafos.
                    </label>
                    <textarea
                      id="letter-draft"
                      value={draft}
                      onChange={(e) => setDraft(e.target.value)}
                      rows={14}
                    />
                    <div className="letter-actions">
                      <button type="button" className="btn-ghost dark" onClick={saveEdit}>Salvar neste aparelho</button>
                      <button type="button" className="btn-link dark" onClick={() => setEditing(false)}>Cancelar</button>
                    </div>
                  </div>
                ) : (
                  <>
                    <motion.p
                      className="letter-greeting"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5, duration: 1.2, ease }}
                    >
                      {content.letter.greeting}
                    </motion.p>
                    {paragraphs.map((p, i) => (
                      <motion.p
                        key={i + p.slice(0, 12)}
                        className="letter-text"
                        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12, filter: 'blur(6px)' }}
                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        transition={{ delay: 1.1 + i * 0.9, duration: 1.4, ease }}
                      >
                        {p}
                      </motion.p>
                    ))}
                    <motion.div
                      className="letter-sign"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 1.3 + paragraphs.length * 0.9, duration: 1.4 }}
                    >
                      <p className="letter-closing">{content.letter.closing}</p>
                      <p className="letter-signature">{fillNames(content.letter.signature)}</p>
                      <HeartShape size={20} color="#e79ac0" />
                    </motion.div>
                  </>
                )}
              </article>

              <div className="letter-below">
                <button type="button" className="btn-ghost" onClick={() => { setEditing(false); setPhase('closed') }}>
                  <Mail size={16} strokeWidth={1.6} /> Guardar a carta no envelope
                </button>
                {editMode && !editing && (
                  <button type="button" className="btn-ghost" onClick={startEdit}>
                    <PenLine size={16} strokeWidth={1.6} /> Editar carta
                  </button>
                )}
                {editMode && saved && !editing && (
                  <button type="button" className="btn-link" onClick={clearSaved}>
                    <RotateCcw size={13} /> Voltar ao texto do content.js
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Section>
  )
}
