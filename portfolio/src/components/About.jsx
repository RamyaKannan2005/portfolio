import { motion } from 'framer-motion'
import { about, profile } from '../data'

export default function About() {
  return (
    <section id="about" className="section-pad relative">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="font-mono text-sm text-accent">About Me</p>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            Who I <span className="text-gradient">am</span>
          </h2>
        </motion.div>

        <div className="grid gap-10 md:grid-cols-[1.4fr_0.6fr]">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4 text-white/75"
          >
            {about.paragraphs.map((p, i) => (
              <p key={i} className="leading-relaxed">{p}</p>
            ))}
            <p className="text-sm text-white/50">{profile.location}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="grid grid-cols-3 gap-4 sm:grid-cols-1"
          >
            {about.highlights.map((h) => (
              <div
                key={h.label}
                className="rounded-2xl glass p-5 text-center shadow-glow/0 hover:shadow-glow transition-shadow"
              >
                <p className="font-display text-3xl font-bold text-gradient">{h.value}</p>
                <p className="mt-1 text-sm text-white/60">{h.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
