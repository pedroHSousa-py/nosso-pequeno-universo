import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, RotateCcw, Sparkles } from 'lucide-react'
import { useActiveSection } from '../hooks/useActiveSection.js'
import './Nav.css'

const ids = (sections) => sections.map((s) => s.id)

/** Navegação discreta: marca no topo, menu elegante e trilha de estrelas no desktop. */
export default function Nav({ sections, onReplayIntro, onOpenStories }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [sectionIds] = useState(() => ids(sections))
  const active = useActiveSection(sectionIds)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = (id) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <header className={`topbar ${scrolled ? 'is-scrolled' : ''}`}>
        <button type="button" className="brand" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <span className="brand-moon" aria-hidden="true" />
          <span className="brand-text">Nosso Pequeno Universo</span>
        </button>
        <button
          type="button"
          className="icon-btn menu-btn"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          aria-controls="menu-universo"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} strokeWidth={1.6} /> : <Menu size={20} strokeWidth={1.6} />}
        </button>
      </header>

      {/* trilha de estrelas (desktop) */}
      <nav className="star-rail" aria-label="Seções">
        {sections.map((s) => (
          <button
            key={s.id}
            type="button"
            className={`rail-dot ${active === s.id ? 'is-active' : ''}`}
            onClick={() => go(s.id)}
            aria-label={s.label}
            aria-current={active === s.id ? 'true' : undefined}
          >
            <span className="rail-label">{s.label}</span>
          </button>
        ))}
      </nav>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="menu-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.nav
              id="menu-universo"
              className="menu-panel glass-card"
              aria-label="Menu"
              initial={{ opacity: 0, y: -16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="menu-title">Para onde vamos, meu amor?</p>
              <ol className="menu-list">
                {sections.map((s, i) => (
                  <motion.li
                    key={s.id}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * i + 0.08 }}
                  >
                    <button
                      type="button"
                      className={`menu-link ${active === s.id ? 'is-active' : ''}`}
                      onClick={() => go(s.id)}
                    >
                      <span className="menu-num">{String(i + 1).padStart(2, '0')}</span>
                      {s.label}
                    </button>
                  </motion.li>
                ))}
              </ol>
              <button
                type="button"
                className="btn-link menu-replay"
                onClick={() => { setOpen(false); onOpenStories() }}
              >
                <Sparkles size={14} /> Ver a retrospectiva
              </button>
              <button
                type="button"
                className="btn-link menu-replay"
                onClick={() => { setOpen(false); onReplayIntro() }}
              >
                <RotateCcw size={14} /> Rever a abertura
              </button>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
