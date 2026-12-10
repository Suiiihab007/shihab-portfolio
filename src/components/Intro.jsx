import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useT } from '../i18n.js'

// Seconds into bgm.mp3. Change these to move the picture pop-up and the move to the homepage.
const PICTURE_CUE = 1.0
const END_CUE = 2.8

export default function Intro({ audio, music, onDone }) {
  const t = useT()
  const [started, setStarted] = useState(false)
  const [pop, setPop] = useState(false)
  const frame = useRef(0)

  const run = withSound => {
    setStarted(true)
    const begin = performance.now()
    const tick = () => {
      const a = audio.current
      const time = withSound && !a.paused ? a.currentTime : (performance.now() - begin) / 1000
      if (time >= PICTURE_CUE) setPop(true)
      if (time >= END_CUE) return onDone()
      frame.current = requestAnimationFrame(tick)
    }
    cancelAnimationFrame(frame.current)
    tick()
  }

  const start = () => {
    if (started) return
    if (!music) return run(false)
    audio.current.currentTime = 0
    audio.current.volume = .35
    audio.current.play().then(() => run(true), () => run(false))
  }

  // Browsers usually block sound until a tap. If autoplay is allowed, start at once.
  useEffect(() => {
    let alive = true
    if (music) {
      audio.current.volume = .35
      audio.current.play().then(() => alive && run(true), () => {})
    }
    return () => { alive = false; cancelAnimationFrame(frame.current) }
  }, [])

  return <motion.main className="intro" onClick={start} exit={{ opacity: 0, scale: 1.08 }} transition={{ duration: .5 }}>
    <svg width="0" height="0" aria-hidden="true"><filter id="goo"><feColorMatrix in="SourceGraphic" type="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 255 -140" /></filter></svg>
    <h1 className={pop ? 'morph done' : 'morph'} aria-label="Shihab"><span>SHIHAB</span><span>শিহাব</span></h1>
    {pop && <motion.img src={`${import.meta.env.BASE_URL}shihab-profile.webp`} alt="Nurul Azim Shihab"
      initial={{ scale: .3, opacity: 0, y: 120 }} animate={{ scale: 1, opacity: 1, y: 0 }} transition={{ type: 'spring', stiffness: 260, damping: 18 }} />}
    {!started && <button>{t('Tap to enter')}</button>}
  </motion.main>
}
