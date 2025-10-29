import { motion } from 'framer-motion'

export default function ProjectCard({ project, onOpen }) {
  return (
    <div className="group rounded-2xl p-[2px] bg-gradient-to-r from-accent to-purple-500 shadow-soft" data-aos="fade-up">
      <motion.article layout whileHover={{ y: -2 }} className="rounded-2xl bg-white overflow-hidden">
        <button onClick={() => onOpen(project)} className="text-left" aria-label={`Open ${project.title} details`}>
          <div className="relative aspect-video overflow-hidden">
            <img src={project.thumbnail} alt="" loading="lazy" referrerPolicy="no-referrer" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden />
            <span className="absolute top-2 left-2 grid h-8 w-8 place-items-center rounded-full bg-white/80 backdrop-blur-sm text-sm shadow-sm" aria-hidden>✨</span>
          </div>
          <div className="p-4">
            <h3 className="text-lg font-semibold">{project.title}</h3>
            <p className="mt-1 text-sm text-slate-600 line-clamp-2">{project.description}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.tech.map(t => (
                <span key={t} className="text-xs rounded-full bg-slate-100/70 ring-1 ring-slate-200 px-2 py-1">{t}</span>
              ))}
            </div>
            <div className="mt-4 h-1 w-12 rounded-full bg-gradient-to-r from-accent to-purple-500 opacity-70" aria-hidden />
            <div className="mt-3 flex items-center justify-between">
              <span className="text-xs text-slate-500">{project.year}</span>
              <div className="flex gap-2">
                {project.github && project.github !== '#' && (
                  <a href={project.github} target="_blank" rel="noreferrer" className="rounded bg-slate-100 px-3 py-1 text-xs text-slate-700 hover:bg-slate-200">View Code</a>
                )}
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noreferrer" className="rounded bg-accent px-3 py-1 text-xs text-white hover:opacity-90">Live Demo</a>
                )}
              </div>
            </div>
          </div>
        </button>
      </motion.article>
    </div>
  )
}