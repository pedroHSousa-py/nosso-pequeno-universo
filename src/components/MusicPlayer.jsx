import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Pause, Play, Volume2, VolumeX } from 'lucide-react'
import './MusicPlayer.css'

/** Player discreto no canto da tela. A música só começa quando ela tocar no play. */
export default function MusicPlayer({ music, title }) {
  const { playing, error, volume, setVolume, muted, setMuted, volumeSupported, toggle } = music
  const [showVolume, setShowVolume] = useState(false)
  const wrapRef = useRef(null)

  useEffect(() => {
    if (!showVolume) return
    const onDown = (e) => {
      if (!wrapRef.current?.contains(e.target)) setShowVolume(false)
    }
    const onKey = (e) => e.key === 'Escape' && setShowVolume(false)
    document.addEventListener('pointerdown', onDown)
    window.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      window.removeEventListener('keydown', onKey)
    }
  }, [showVolume])

  const silent = muted || volume === 0

  return (
    <div className={`music ${playing ? 'is-playing' : ''}`} ref={wrapRef}>
      <button
        type="button"
        className="music-play"
        onClick={toggle}
        aria-label={playing ? 'Pausar música' : 'Tocar música'}
        aria-pressed={playing}
      >
        {playing ? <Pause size={18} strokeWidth={1.8} /> : <Play size={18} strokeWidth={1.8} className="play-icon" />}
      </button>

      <div className="music-info">
        <span className="music-bars" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} style={{ animationDelay: `${i * 0.18}s` }} />
          ))}
        </span>
        <span className="music-title">{error ? 'Música não encontrada' : playing ? title : 'Nossa música'}</span>
      </div>

      <button
        type="button"
        className="music-vol-btn"
        onClick={() => (volumeSupported ? setShowVolume((v) => !v) : setMuted((m) => !m))}
        aria-label={volumeSupported ? 'Ajustar volume' : silent ? 'Ativar som' : 'Silenciar'}
        aria-expanded={volumeSupported ? showVolume : undefined}
      >
        {silent ? <VolumeX size={17} strokeWidth={1.7} /> : <Volume2 size={17} strokeWidth={1.7} />}
      </button>

      <AnimatePresence>
        {showVolume && (
          <motion.div
            className="music-volume glass-card"
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.25 }}
          >
            <label htmlFor="music-volume" className="sr-only">Volume</label>
            <input
              id="music-volume"
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={muted ? 0 : volume}
              onChange={(e) => {
                setVolume(Number(e.target.value))
                if (muted) setMuted(false)
              }}
              style={{ '--val': `${(muted ? 0 : volume) * 100}%` }}
            />
            <button type="button" className="btn-link music-mute" onClick={() => setMuted((m) => !m)}>
              {muted ? 'Ativar som' : 'Silenciar'}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {error && (
        <p className="music-error" role="status">
          Adicione um arquivo em <code>public/music/</code> e configure em <code>content.js</code>.
        </p>
      )}
    </div>
  )
}
