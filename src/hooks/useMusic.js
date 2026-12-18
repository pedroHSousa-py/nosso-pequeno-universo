import { useCallback, useEffect, useRef, useState } from 'react'
import { asset } from '../utils/asset.js'
import { useLocalStorage } from './useLocalStorage.js'

/**
 * Controla a música de fundo. O <audio> vive no topo do app,
 * então a música continua tocando enquanto ela navega entre as seções.
 * Nunca toca sozinha: só depois de um toque/clique.
 */
export function useMusic({ src, defaultVolume = 0.6 }) {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [error, setError] = useState(false)
  const [volumeSupported, setVolumeSupported] = useState(true)
  const [volume, setVolume] = useLocalStorage('volume', defaultVolume)
  const [muted, setMuted] = useLocalStorage('muted', false)

  useEffect(() => {
    const audio = new Audio()
    audio.loop = true
    audio.preload = 'none'
    audio.src = asset(src)
    audioRef.current = audio

    // iPhone/iPad não permitem alterar o volume pelo site (só pelos botões do aparelho)
    audio.volume = 0.5
    setVolumeSupported(Math.abs(audio.volume - 0.5) < 0.01)

    const onPlay = () => { setPlaying(true); setError(false) }
    const onPause = () => setPlaying(false)
    const onError = () => { setPlaying(false); setError(true) }
    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)
    audio.addEventListener('error', onError)
    return () => {
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
      audio.removeEventListener('error', onError)
      audio.pause()
      audio.removeAttribute('src')
      audio.load()
    }
  }, [src])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = Math.min(1, Math.max(0, volume))
    audio.muted = muted
  }, [volume, muted, src])

  const play = useCallback(async () => {
    const audio = audioRef.current
    if (!audio) return
    try {
      await audio.play()
    } catch (e) {
      if (e?.name !== 'AbortError') setError(true)
    }
  }, [])

  const toggle = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    if (audio.paused) play()
    else audio.pause()
  }, [play])

  return { playing, error, volume, setVolume, muted, setMuted, volumeSupported, play, toggle }
}
