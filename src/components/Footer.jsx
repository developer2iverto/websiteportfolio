import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-gradient-to-r from-accent/10 to-purple-500/10">
      <div className="relative container py-8 flex flex-col sm:flex-row gap-4 items-center justify-between text-sm text-slate-600">
        <p>© {new Date().getFullYear()} Company. All rights reserved.</p>
        <nav aria-label="Footer">
          <ul className="flex gap-4">
            <li><Link to="/" className="text-slate-700 hover:text-accent">Home</Link></li>
            <li><Link to="/projects" className="text-slate-700 hover:text-accent">Projects</Link></li>
            <li><Link to="/contact" className="text-slate-700 hover:text-accent">Contact</Link></li>
            <li><a href="https://iverto.ai/" target="_blank" rel="noreferrer" className="text-slate-700 hover:text-accent">iverto.ai</a></li>
          </ul>
        </nav>
      </div>
    </footer>
  )
}