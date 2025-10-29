import ProjectsGrid from '../components/ProjectsGrid.jsx'

export default function Projects() {
  return (
    <main className="container py-10">
      <h1 className="text-3xl font-bold">Projects</h1>
      <p className="mt-2 text-slate-600">Filter by tags or search by title.</p>
      <ProjectsGrid />
    </main>
  )
}