import { motion } from 'framer-motion'
import { Award, Medal } from 'lucide-react'
import { certifications, achievements } from '../data'

export default function Certifications() {
  return (
    <section id="certifications" className="section-pad relative bg-surface/30">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="font-mono text-sm text-accent">Certifications</p>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            Credentials I've <span className="text-gradient">earned</span>
          </h2>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              whileHover={{ y: -6 }}
              className="flex items-start gap-4 rounded-2xl glass p-5 transition-shadow hover:shadow-glow-cyan"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent to-primary">
                <Award size={18} />
              </span>
              <div>
                <h3 className="text-sm font-semibold leading-snug">{c.name}</h3>
                <p className="mt-1 text-xs text-white/50">{c.org}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <p className="font-mono text-sm text-accent">Achievements</p>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              Moments I'm <span className="text-gradient">proud of</span>
            </h2>
          </motion.div>

          <div className="flex flex-wrap gap-4">
            {achievements.map((a, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                whileHover={{ scale: 1.03 }}
                className="flex items-center gap-3 rounded-full glass px-5 py-3 shadow-glow/0 hover:shadow-glow"
              >
                <Medal size={18} className="text-accent" />
                <div>
                  <p className="text-sm font-semibold">{a.title}</p>
                  <p className="text-xs text-white/50">{a.org}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
