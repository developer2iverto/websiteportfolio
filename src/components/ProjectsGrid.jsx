import { useMemo, useState } from 'react'
import ProjectsData from '../data/projects.js'
import Filters from './Filters.jsx'
import ProjectCard from './ProjectCard.jsx'
import ProjectModal from './ProjectModal.jsx'

export default function ProjectsGrid() {
  const [query, setQuery] = useState('')
  const [tags, setTags] = useState([])
  const [active, setActive] = useState(null)

  const allTags = useMemo(() => Array.from(new Set(ProjectsData.flatMap(p => p.tech))), [])

  const filtered = useMemo(() => {
    return ProjectsData.filter(p => {
      const matchQuery = p.title.toLowerCase().includes(query.toLowerCase())
      const matchTags = tags.length ? tags.every(t => p.tech.includes(t)) : true
      return matchQuery && matchTags
    })
  }, [query, tags])

  return (
    <section className="container py-8">
      <Filters query={query} setQuery={setQuery} tags={tags} setTags={setTags} allTags={allTags} count={filtered.length} />
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map(p => (
          <ProjectCard key={p.id} project={p} onOpen={setActive} />
        ))}
      </div>
      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  )
}