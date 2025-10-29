import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* animated gradient blobs */}
      <motion.div aria-hidden className="absolute -top-24 -left-24 h-64 w-64 rounded-full bg-accent/20 blur-3xl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }} />
      <motion.div aria-hidden className="absolute top-10 right-0 h-72 w-72 rounded-full bg-purple-300/30 blur-3xl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.4 }} />

      <div className="container py-20 sm:py-28">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl sm:text-5xl font-extrabold tracking-tight"
        >
          <span className="bg-gradient-to-r from-accent to-purple-600 bg-clip-text text-transparent">
            Transforming industries with AI-powered vision solutions
          </span>
        </motion.h1>
        <p className="mt-4 max-w-2xl text-slate-600">
          We specialize in Smart Vision AI for surveillance, anomaly detection, SOP verification, and quality inspections—delivering intelligent, scalable, and reliable tools.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
            <Link to="/projects" className="rounded bg-accent px-5 py-2.5 font-medium text-white shadow-soft hover:opacity-90">View Projects</Link>
          </motion.div>
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
            <Link to="/contact" className="rounded border border-slate-300 px-5 py-2.5 font-medium hover:bg-slate-100">Contact</Link>
          </motion.div>
        </div>

        {/* quick stats */}
        <div className="mt-8 flex flex-wrap gap-3 text-sm">
          {['Real-time alerts','Edge-ready deployments','Multi-industry use'].map((s) => (
            <span key={s} className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">{s}</span>
          ))}
        </div>
      </div>

      {/* decorative wave removed per request */}
    </section>
  )
}