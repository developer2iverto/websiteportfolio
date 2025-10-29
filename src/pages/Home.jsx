import Hero from '../components/Hero.jsx'
import Highlights from '../components/Highlights.jsx'
import ProjectsGrid from '../components/ProjectsGrid.jsx'

export default function Home() {
  return (
    <main>
      <Hero />
      <Highlights />
      <section className="container py-10">
        <h2 className="text-2xl font-bold">Featured Projects</h2>
        <ProjectsGrid />
      </section>
    </main>
  )
}