import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import logo from '../assets/webilo-logo.svg'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Removed dark mode toggle per request

  return (
    <nav aria-label="Primary" className={`sticky top-0 z-50 backdrop-blur ${scrolled ? 'bg-white/70' : ''} border-b border-slate-200/60`}> 
      <div className="container flex items-center justify-between py-3">
        <Link to="/" className="flex items-center gap-2" aria-label="Go to Home">
          <img src={logo} alt="WEBILO" className="h-8 w-auto" />
        </Link>

        <button aria-label="Toggle menu" onClick={() => setOpen(v => !v)} className="sm:hidden p-2 rounded hover:bg-slate-100">
          <span className="sr-only">Open menu</span>
          <div className="space-y-1">
            <span className="block h-0.5 w-6 bg-slate-700"></span>
            <span className="block h-0.5 w-6 bg-slate-700"></span>
            <span className="block h-0.5 w-6 bg-slate-700"></span>
          </div>
        </button>

        <ul className="hidden sm:flex items-center gap-6">
          {['/', '/projects', '/contact'].map((to, i) => (
            <li key={to}>
              <NavLink to={to} className={({ isActive }) => `text-sm font-medium hover:text-accent ${isActive ? 'text-accent' : ''}`}
                aria-current={({ isActive }) => isActive ? 'page' : undefined}>
                {['Home','Projects','Contact'][i]}
              </NavLink>
            </li>
          ))}
          {/* theme toggle removed */}
        </ul>

        {open && (
          <motion.ul initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} className="sm:hidden absolute left-0 right-0 top-full bg-white/90 border-t border-slate-200">
            {['/','/projects','/contact'].map((to, i) => (
              <li key={to}>
                <NavLink to={to} className={({ isActive }) => `block px-4 py-3 ${isActive ? 'text-accent' : ''}`} onClick={() => setOpen(false)}>
                  {['Home','Projects','Contact'][i]}
                </NavLink>
              </li>
            ))}
            {/* theme toggle removed from mobile menu */}
          </motion.ul>
        )}
      </div>
    </nav>
  )
}