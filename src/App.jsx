import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion'

import { content } from './content.js'
import { useMusic } from './hooks/useMusic.js'

import Starfield from './components/Starfield.jsx'
import Intro from './components/Intro.jsx'
import Stories from './components/Stories.jsx'
import Nav from './components/Nav.jsx'
import MusicPlayer from './components/MusicPlayer.jsx'
import Counter from './components/Counter.jsx'
import Gallery from './components/Gallery.jsx'
import Timeline from './components/Timeline.jsx'
import LoveLetter from './components/LoveLetter.jsx'
import Reasons from './components/Reasons.jsx'
import Garden from './components/Garden.jsx'
import Surprise from './components/Surprise.jsx'
import Pop from './components/Pop.jsx'
import Finale from './components/Finale.jsx'

export const SECTIONS = [
  { id: 'tempo', label: 'Nosso tempo' },
  { id: 'galeria', label: 'Galeria' },
  { id: 'historia', label: 'Nossa história' },
  { id: 'carta', label: 'A carta' },
  { id: 'motivos', label: '100 motivos' },
  { id: 'jardim', label: 'Jardim mágico' },
  { id: 'surpresa', label: 'Surpresa' },
  { id: 'pop', label: 'Se a gente fosse...' },
  { id: 'final', label: 'Até em outras vidas' },
]

function Experience() {
  const reduce = useReducedMotion()
  // 'intro' → 'warp' (atravessando a galáxia) → 'stories' (retrospectiva) → 'main'
  const [phase, setPhase] = useState('intro')
  const timer = useRef(0)
  const music = useMusic(content.music)

  const enter = useCallback(() => {
    if (phase !== 'intro') return
    if (content.music.startOnEnter) music.play()
    setPhase('warp')
    timer.current = window.setTimeout(() => {
      setPhase('stories')
      window.scrollTo(0, 0)
    }, reduce ? 450 : 1750)
  }, [phase, reduce, music])

  const openStories = useCallback(() => {
    window.scrollTo(0, 0)
    setPhase('stories')
  }, [])

  const explore = useCallback(() => {
    window.clearTimeout(timer.current)
    setPhase('main')
    window.scrollTo(0, 0)
  }, [])

  const replayIntro = useCallback(() => {
    window.scrollTo(0, 0)
    setPhase('intro')
  }, [])

  useEffect(() => () => window.clearTimeout(timer.current), [])

  return (
    <>
      <a className="skip-link" href="#conteudo" onClick={phase !== 'main' ? explore : undefined}>
        Pular para o conteúdo
      </a>
      <div className="cosmos" aria-hidden="true" />
      <Starfield warp={phase === 'warp'} />

      <AnimatePresence>
        {(phase === 'intro' || phase === 'warp') && <Intro key="intro" leaving={phase === 'warp'} onEnter={enter} />}
      </AnimatePresence>

      <AnimatePresence>
        {phase === 'stories' && <Stories key="stories" music={music} onFinish={explore} />}
      </AnimatePresence>

      {phase === 'main' && <Nav sections={SECTIONS} onReplayIntro={replayIntro} onOpenStories={openStories} />}

      {phase === 'main' && (
        <motion.div
          className="app-main"
          initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: reduce ? 0.4 : 1.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <main id="conteudo">
            <Counter />
            <Gallery />
            <Timeline />
            <LoveLetter />
            <Reasons />
            <Garden />
            <Surprise />
            <Pop />
            <Finale />
          </main>
          <footer className="site-footer">
            <span aria-hidden="true">✦</span> Nosso Pequeno Universo <span aria-hidden="true">✦</span>
          </footer>
        </motion.div>
      )}

      {phase !== 'stories' && <MusicPlayer music={music} title={content.music.title} />}
    </>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Experience />
    </MotionConfig>
  )
}
