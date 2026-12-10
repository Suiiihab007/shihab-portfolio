import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

// Seconds into bgm.mp3: when the picture pops up, and when the homepage opens.
const PICTURE_CUE = 1.0
const END_CUE = 2.8

export default function Intro({ audio, music, onDone }) {
  const [pop, setPop] = useState(false)
  const frame = useRef(0)

  // The animation follows the music clock when sound plays, or a timer when it cannot.
  const run = withSound => {
    cancelAnimationFrame(frame.current)
    setPop(false)
    const begin = performance.now()
    const tick = () => {
      const a = audio.current
      const time = withSound && !a.paused ? a.currentTime : (performance.now() - begin) / 1000
      if (time >= PICTURE_CUE) setPop(true)
      if (time >= END_CUE) return onDone()
      frame.current = requestAnimationFrame(tick)
    }
    tick()
  }

  const play = () => {
    audio.current.currentTime = 0
    audio.current.volume = .35
    return audio.current.play()
  }

  useEffect(() => {
    let alive = true
    if (music) play().then(() => alive && run(true), () => alive && run(false))
    else run(false)
    return () => { alive = false; cancelAnimationFrame(frame.current) }
  }, [])

  return <motion.main className="intro" exit={{ opacity: 0, scale: 1.08 }} transition={{ duration: .5 }}>
    <motion.h1 initial={{ opacity: 0, scale: 1.6, filter: 'blur(24px)' }} animate={{ opacity: 1, scale: 1, filter: 'blur(0px)', y: pop ? '-28vh' : 0 }} transition={{ duration: .6 }}>SHIHAB</motion.h1>
    <motion.img src={`${import.meta.env.BASE_URL}shihab-profile.webp`} alt="Nurul Azim Shihab"
      initial={{ opacity: 0, scale: .3, y: 120 }} animate={pop ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: .3, y: 120 }} transition={{ type: 'spring', stiffness: 260, damping: 18 }} />
  </motion.main>
}
