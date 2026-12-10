import { Lang } from './i18n.js'
import bn from './bn.js'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import {
  Github, Linkedin, Mail, ArrowUpRight, Menu, X, Sun, Moon, Facebook, Instagram, Volume2, VolumeX
} from 'lucide-react'

import ProjectModal from './components/ProjectModal.jsx'
import Intro from './components/Intro.jsx'
import ViewCount from './components/ViewCount.jsx'
import { projects, skills, contact } from './data.js'

const stored = (k, d) => { try { return localStorage.getItem(k) || d } catch { return d } }

export default function App() {
  const [lang, setLang] = useState(() => stored('lang', 'en'))
  const [playing, setPlaying] = useState(false)
  const audio = useRef(null)
  const t = s => (lang === 'bn' ? bn[s] ?? s : s)
  useEffect(() => {
    document.documentElement.lang = lang
    try { localStorage.setItem('lang', lang) } catch {}
  }, [lang])
  const playMusic = () => { audio.current.volume = .35; audio.current.play().catch(() => {}) }
  const toggleMusic = () => {
    if (playing) audio.current.pause()
    else playMusic()
    try { localStorage.setItem('music', playing ? 'off' : 'on') } catch {}
  }
  const [stage, setStage] = useState('intro')
  const [activeProject, setActiveProject] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)

  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('theme') || 'day' } catch { return 'day' }
  })
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('theme', theme) } catch {}
  }, [theme])

  // If sound was blocked, only start the music on the first click or key press; nothing replays.
  useEffect(() => {
    if (stored('music', 'on') !== 'on') return
    const stop = () => { window.removeEventListener('click', first); window.removeEventListener('keydown', first) }
    const first = e => {
      if (!e.target.closest?.('.music-toggle') && audio.current.paused) {
        playMusic()
      }
      stop()
    }
    window.addEventListener('click', first)
    window.addEventListener('keydown', first)
    return stop
  }, [])

  const nav = ['Home', 'Projects', 'Skills', 'About', 'Contact']

  const goTo = id => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <Lang.Provider value={lang}>
    <MotionConfig reducedMotion="user">
    <div className="app-shell">
      <audio ref={audio} src={`${import.meta.env.BASE_URL}bgm.mp3`} loop preload="auto" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <button className="float-btn music-toggle" onClick={toggleMusic} aria-label={playing ? 'Mute music' : 'Play music'}>
        {playing ? <Volume2 size={18} /> : <VolumeX size={18} />}
      </button>
      <button className="float-btn lang-toggle" onClick={() => setLang(lang === 'en' ? 'bn' : 'en')} aria-label="Switch language">
        {lang === 'en' ? 'বাং' : 'EN'}
      </button>
      <button className="theme-toggle" onClick={() => setTheme(theme === 'day' ? 'night' : 'day')}
        aria-label={`Switch to ${theme === 'day' ? 'night' : 'day'} mode`}>
        {theme === 'day' ? <Moon size={18} /> : <Sun size={18} />}
      </button>

      

      <AnimatePresence>
        {stage === 'intro' && (
          <Intro key="intro" audio={audio} music={stored('music', 'on') === 'on'} onDone={() => { setStage('home'); window.scrollTo(0, 0) }} />
        )}
      </AnimatePresence>

      {stage === 'home' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>

          <section id="home" className="hero">
            <div className="hero-panel" />
            <header className="site-header">
              
              <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
                {nav.slice(1).map(item => <button key={item} onClick={() => goTo(item.toLowerCase())}>{t(item)}</button>)}
              </nav>
              <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu" aria-expanded={menuOpen}>
                {menuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </header>

            <motion.div className="hero-copy" initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .7 }}>
              <h1><span className="hero-word">{t("BUILD")}</span><span className="hero-name">{t("Nurul Azim Shihab")}</span></h1>
              <p>{t("Code that works.")}<br />{t("Ideas that become real.")}</p>
              <button className="primary-button" onClick={() => goTo('projects')}>{t("VIEW WORK")} <ArrowUpRight size={16} /></button>
            </motion.div>

            <motion.img className="hero-person" src={`${import.meta.env.BASE_URL}shihab-profile.webp`} alt="Illustrated portrait of Nurul Azim Shihab"
              initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .9, delay: .15 }} />

            <div className="hero-stack">
              <div>{['C++', 'Py', 'JS', 'Qt'].map(t => <b key={t}>{t}</b>)}</div>
              <p>{t("Tools I’m learning and building with.")}</p>
            </div>

            <div className="hero-status">
              <small>{t("AVAILABLE FOR")} <i /></small>
              <strong>{t("Projects &")}<br />{t("Collaboration")}</strong>
              <p>{t('Computer Science & Engineering student, IIUC.')}</p>
            </div>

            <button className="hero-current" onClick={() => setActiveProject(projects[0])}>
              <small>{t('LATEST PROJECT')} · V2.0</small>
              <strong>OS LAB</strong>
              <span>{t("Interactive Operating System Simulator")} <ArrowUpRight size={14} /></span>
            </button>
          </section>

          <main>

            {/* PROJECTS */}
            <section id="projects" className="section projects-section">

              <div className="section-heading">
                <div>
                  <p className="eyebrow">{t("SELECTED WORK")}</p>
                  <h2>
                    {t("Things I've")} <span className="gradient-text">{t("built.")}</span>
                  </h2>
                </div>
                <span className="section-count">01 / PROJECTS</span>
              </div>

              <p className="section-intro">
                {t("A collection of experiments, coursework and ideas I'm bringing to life. More projects are on the way.")}
              </p>

              <article className="oslab">
                <div className="oslab-bar"><span>PROJECT_01 / FEATURED</span><span>{projects[0].year}</span></div>
                <div className="oslab-copy">
                  <img className="oslab-cover" src={projects[0].image} alt="" />
                  <h3>{projects[0].title}</h3>
                  <p>{t(projects[0].description)}</p>
                  <ul>{projects[0].features.map(f => <li key={f}>{t(f)}</li>)}</ul>
                  <div className="tag-row">{projects[0].tags.map(t => <span className="tag" key={t}>{t}</span>)}</div>
                  <button className="primary-button" onClick={() => setActiveProject(projects[0])}>{t("SYSTEM OVERVIEW")} <ArrowUpRight size={16} /></button>
                </div>
                <figure className="terminal">
                  <p>$ scheduler --algorithm FCFS</p>
                  <table>
                    <thead><tr><th>PID</th><th>Arrival</th><th>Burst</th><th>Finish</th></tr></thead>
                    <tbody>{[[1,0,5,5],[2,1,3,8],[3,2,7,15],[4,3,2,17]].map(([id,a,b,f]) => <tr key={id}><td>P{id}</td><td>{a}</td><td>{b}</td><td>{f}</td></tr>)}</tbody>
                  </table>
                  <div className="gantt">{[5,3,7,2].map((n,i) => <span key={i} style={{ flex: n }}>P{i+1}</span>)}</div>
                  <figcaption>{t("Conceptual graphic with sample data, not an application screenshot.")}</figcaption>
                </figure>
              </article>

              <div className="project-grid">
                {projects.slice(1).map((project, i) => (
                  <motion.button key={project.title} className="project-card" onClick={() => setActiveProject(project)}
                    initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                    <div className="project-image"><img src={project.image} alt="" loading="lazy" /></div>
                    <div className="project-info">
                      <p>PROJECT_0{i + 2} · {project.type}</p>
                      <h3>{project.title}</h3>
                      <span>{t(project.description)}</span>
                      <small>{project.tags.join(' / ')}</small>
                    </div>
                  </motion.button>
                ))}
              </div>

            </section>

            {/* SKILLS */}
            <section id="skills" className="section skills-section">

              <div className="section-heading">
                <div>
                  <p className="eyebrow">{t("MY TOOLKIT")}</p>
                  <h2>
                    {t("Learning by")} <span className="gradient-text">{t("building.")}</span>
                  </h2>
                </div>
                <span className="section-count">02 / SKILLS</span>
              </div>

              <p className="section-intro">
                {t("The tools and technologies I'm currently exploring. I believe strong skills come from consistent practice.")}
              </p>

              <div className="skills-grid">
                {skills.map((skill, i) => (
                  <motion.div
                    className="skill-card"
                    key={skill.name}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * .06 }}
                  >
                    <span className="skill-icon">{skill.icon}</span>
                    <div>
                      <h3>{skill.name}</h3>
                      <p>{t(skill.level)}</p>
                    </div>
                    <span className="skill-index">0{i + 1}</span>
                  </motion.div>
                ))}
              </div>

            </section>

            {/* ABOUT */}
            <section id="about" className="section about-section">

              <div className="about-visual">
                <img src={`${import.meta.env.BASE_URL}shihab.jpg`} alt="Photograph of Nurul Azim Shihab" />
                <div className="about-caption">
                  {t("THE PERSON BEHIND THE PROJECTS")}
                </div>
              </div>

              <div className="about-copy">

                <p className="eyebrow">{t("A LITTLE ABOUT ME")}</p>

                <h2>
                  {t("Curious mind.")}<br />
                  <span className="gradient-text">{t("Future engineer.")}</span>
                </h2>

                <p>
                  {t("I'm Nurul Azim Shihab, currently studying Computer Science and Engineering at International Islamic University Chittagong (IIUC).")}
                </p>

                <p>
                  {t("I'm learning programming, strengthening my problem-solving skills and exploring software development, embedded systems and robotics. I enjoy turning classroom concepts into practical projects.")}
                </p>

                <div className="education-card">
                  <span className="education-mark">IIUC</span>
                  <div>
                    <b>{t("International Islamic University Chittagong")}</b>
                    <small>
                      {t("BSc in Computer Science & Engineering · Currently studying")}
                    </small>
                  </div>
                </div>
                <div className="education-card">
                  <span className="education-mark">HSC</span>
                  <div>
                    <b>{t('Govt. City College')}</b>
                    <small>{t('Higher Secondary Certificate (HSC) | Science Stream')}</small>
                  </div>
                </div>
                <div className="education-card">
                  <span className="education-mark">SSC</span>
                  <div>
                    <b>{t('Sitakunda Govt. Model High School')}</b>
                    <small>{t('Secondary School Certificate (SSC) | Science Stream')}</small>
                  </div>
                </div>

              </div>
            </section>

            {/* CONTACT */}
            <section id="contact" className="contact-section">

              <p className="eyebrow">{t("HAVE AN IDEA?")}</p>

              <h2>
                {t("Let's make something")}<br />
                <span className="gradient-text">{t("meaningful.")}</span>
              </h2>

              <p>
                {t("I'm always interested in learning, sharing ideas and collaborating on interesting projects.")}
              </p>

              <a
                className="primary-button contact-button"
                href={`mailto:${contact.email}`}
              >
                {t("Get in touch")} <ArrowUpRight size={17} />
              </a>

              <div className="socials">
                  {[['GitHub', 'Suiiihab007', contact.github, Github], ['LinkedIn', 'Shihab Azim', contact.linkedin, Linkedin], ['Facebook', t('Say hello'), contact.facebook, Facebook], ['Instagram', '@na.shib_', contact.instagram, Instagram]].map(([name, handle, url, Icon]) => (
                    <a key={name} href={url} target="_blank" rel="noreferrer">
                      <Icon size={22} />
                      <span><b>{name}</b><small>{handle}</small></span>
                      <ArrowUpRight size={18} />
                    </a>
                  ))}
                </div>

            </section>

          </main>

          {/* FOOTER */}
          <footer>
            <ViewCount />

            <a className="brand" href="#home" onClick={e => {
              e.preventDefault()
              goTo('home')
            }}>
              SHIHAB<span>.</span>
            </a>

            <p>{t("Designed & built with curiosity by Nurul Azim Shihab.")}</p>

            <span>© 2026 · ALL RIGHTS RESERVED</span>

          </footer>

        </motion.div>
      )}

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />

    </div>
    </MotionConfig>
    </Lang.Provider>
  )
}
