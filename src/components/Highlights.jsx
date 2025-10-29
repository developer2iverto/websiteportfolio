import { motion } from 'framer-motion'

export default function Highlights() {
  const items = [
    {
      title: 'Smart Vision AI',
      desc: 'Surveillance, anomaly detection, SOP checks, and inspections.',
      icon: '👁️',
    },
    {
      title: 'Fast Deployment',
      desc: 'Edge-ready and scalable across industries with minimal setup.',
      icon: '⚡',
    },
    {
      title: 'Accuracy & Reliability',
      desc: 'Robust models tuned for precision and real-time alerts.',
      icon: '✅',
    },
  ]

  return (
    <section className="container py-10" aria-label="Key highlights">
      <div className="grid gap-6 sm:grid-cols-3">
        {items.map((it, i) => (
          <motion.div key={it.title} data-aos="fade-up" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            whileHover={{ y: -2 }}
            className="group rounded-2xl p-[2px] bg-gradient-to-r from-accent to-purple-500 shadow-soft">
            <div className="rounded-2xl bg-white p-5">
              <div className="flex items-center gap-3">
                <motion.span aria-hidden className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-accent/15 to-purple-500/15 ring-1 ring-slate-200 text-lg"
                  whileHover={{ rotate: 8 }} transition={{ type: 'spring', stiffness: 300, damping: 15 }}>
                  {it.icon}
                </motion.span>
                <h3 className="text-base font-semibold">{it.title}</h3>
              </div>
              <p className="mt-2 text-sm text-slate-600">{it.desc}</p>
              <div className="mt-4 h-1 w-12 rounded-full bg-gradient-to-r from-accent to-purple-500 opacity-70" aria-hidden />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}