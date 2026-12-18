import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { asset } from '../utils/asset.js'
import { useScrollLock } from '../hooks/useScrollLock.js'
import './Lightbox.css'

/** Foto ampliada com navegação por setas, teclado e gesto de arrastar. */
export default function Lightbox({ photos, index, onChange, onClose }) {
  const open = index !== null
  const closeRef = useRef(null)
  const lastFocus = useRef(null)
  useScrollLock(open)

  const prev = () => onChange((index - 1 + photos.length) % photos.length)
  const next = () => onChange((index + 1) % photos.length)

  useEffect(() => {
    if (!open) return
    lastFocus.current = document.activeElement
    closeRef.current?.focus()
    return () => lastFocus.current?.focus?.()
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const photo = open ? photos[index] : null

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Foto ampliada"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          <button ref={closeRef} type="button" className="icon-btn lightbox-close" onClick={onClose} aria-label="Fechar foto">
            <X size={20} strokeWidth={1.6} />
          </button>

          <AnimatePresence mode="wait" initial={false}>
            <motion.figure
              key={index}
              className="lightbox-frame"
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              drag={photos.length > 1 ? 'x' : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.35}
              onDragEnd={(_, info) => {
                if (info.offset.x < -70) next()
                else if (info.offset.x > 70) prev()
              }}
            >
              <span className="polaroid-star s1" aria-hidden="true">✦</span>
              <span className="polaroid-star s2" aria-hidden="true">✧</span>
              <img src={asset(photo.src)} alt={photo.alt} draggable="false" />
              <figcaption>
                {photo.caption}
                <span className="lightbox-count">{index + 1} / {photos.length}</span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>

          {photos.length > 1 && (
            <>
              <button type="button" className="icon-btn lightbox-nav prev" onClick={prev} aria-label="Foto anterior">
                <ChevronLeft size={22} strokeWidth={1.6} />
              </button>
              <button type="button" className="icon-btn lightbox-nav next" onClick={next} aria-label="Próxima foto">
                <ChevronRight size={22} strokeWidth={1.6} />
              </button>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
