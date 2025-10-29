import { useEffect } from 'react'
import { motion } from 'framer-motion'

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  if (!project) return null

  return (
    <div role="dialog" aria-modal="true" aria-label={`${project.title} details`} className="fixed inset-0 z-50 flex items-center justify-center">
      <button className="absolute inset-0 bg-black/60" onClick={onClose} aria-label="Close modal background" />
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="relative max-h-[85vh] w-[95vw] max-w-3xl overflow-y-auto rounded-xl bg-white border border-slate-200">
        <div className="flex justify-between items-center p-4 border-b border-slate-200">
          <h3 className="text-xl font-semibold">{project.title}</h3>
          <button onClick={onClose} className="rounded p-2 hover:bg-slate-100" aria-label="Close modal">✕</button>
        </div>
        <div className="p-4 space-y-4">
          <p className="text-slate-700">{project.longDescription}</p>
          <div className="grid grid-cols-2 gap-3">
            {project.images.map((src, i) => (
              <img key={i} src={src} alt="" loading="lazy" referrerPolicy="no-referrer" className="rounded" />
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {project.tech.map(t => (
              <span key={t} className="text-xs rounded-full bg-slate-100 px-2 py-1">{t}</span>
            ))}
          </div>
          <div className="flex gap-4">
            {project.github && project.github !== '#' && (
              <a href={project.github} target="_blank" rel="noreferrer" className="rounded bg-slate-100 px-4 py-2 hover:bg-slate-200">GitHub</a>
            )}
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noreferrer" className="rounded bg-accent px-4 py-2 text-white hover:opacity-90">Live Demo</a>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  )
}