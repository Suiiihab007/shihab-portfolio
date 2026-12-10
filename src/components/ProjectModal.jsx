import { useT } from '../i18n.js'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
export default function ProjectModal({ project, onClose }) {
  const t = useT()
  return <AnimatePresence>{project && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
    <motion.article className="project-modal" initial={{ y: 35, scale: .96 }} animate={{ y: 0, scale: 1 }} exit={{ y: 25, opacity: 0 }} onClick={e => e.stopPropagation()}>
      <button className="modal-close" onClick={onClose} aria-label="Close"><X/></button><img src={project.image} alt=""/><div className="modal-copy"><p className="eyebrow">{project.type} · {project.year}</p><h2>{project.title}</h2><p>{t(project.description)}</p>{project.link && <a className="primary-button" href={project.link} target="_blank" rel="noreferrer">{t('Visit website')} ↗</a>}<div className="tag-row">{project.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>{project.features && <><h3 className="project-feature-title">{t("Key features")}</h3><ul className="project-features">{project.features.map(feature => <li key={feature}>{t(feature)}</li>)}</ul></>}{project.featured && <p className="modal-note">{t("Educational simulator · Cover illustration, not an application screenshot.")}</p>}</div>
    </motion.article>
  </motion.div>}</AnimatePresence>
}
