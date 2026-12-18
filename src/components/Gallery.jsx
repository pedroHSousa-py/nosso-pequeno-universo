import { useState } from 'react'
import { motion } from 'framer-motion'
import Section from './Section.jsx'
import Lightbox from './Lightbox.jsx'
import { content } from '../content.js'
import { asset } from '../utils/asset.js'
import './Gallery.css'

const tilts = [-3, 2, -1.5, 3, -2.5, 1.5, -1, 2.5]

export default function Gallery() {
  const { photos } = content.gallery
  const [index, setIndex] = useState(null)
  const hasPlaceholder = photos.some((p) => p.isPlaceholder)

  return (
    <Section
      id="galeria"
      className="gallery-section"
      eyebrow={content.gallery.eyebrow}
      title={content.gallery.title}
      subtitle={content.gallery.subtitle}
      hint={hasPlaceholder ? 'Fotos de exemplo — coloque as de vocês em public/photos/' : null}
    >
      <ul className="polaroid-track" aria-label="Fotografias">
        {photos.map((photo, i) => (
          <motion.li
            key={photo.src + i}
            className={`polaroid-item${photo.wide ? ' wide' : ''}`}
            style={{ '--tilt': `${tilts[i % tilts.length]}deg` }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.9, delay: (i % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.button
              type="button"
              className="polaroid"
              onClick={() => setIndex(i)}
              aria-label={`Ampliar foto: ${photo.caption}`}
              whileTap={{ scale: 0.97 }}
            >
              <span className="polaroid-star s1" aria-hidden="true">✦</span>
              <span className="polaroid-star s2" aria-hidden="true">✧</span>
              <span className="polaroid-photo">
                <img src={asset(photo.src)} alt={photo.alt} style={{ objectPosition: photo.focus }} loading="lazy" decoding="async" />
                {photo.isPlaceholder && <span className="polaroid-badge">Foto de exemplo</span>}
              </span>
              <span className="polaroid-caption">{photo.caption}</span>
            </motion.button>
          </motion.li>
        ))}
      </ul>
      <p className="gallery-tip" aria-hidden="true">
        <span className="tip-mobile">Deslize para o lado · toque para ampliar</span>
        <span className="tip-desktop">Clique em uma foto para ampliar</span>
      </p>

      <Lightbox photos={photos} index={index} onChange={setIndex} onClose={() => setIndex(null)} />
    </Section>
  )
}
