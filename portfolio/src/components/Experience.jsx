import { motion } from 'framer-motion'
import { Briefcase } from 'lucide-react'
import { experience } from '../data'

export default function Experience() {
  return (
    <section id="experience" className="section-pad relative">
      <div className="mx-auto max-w-4xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="font-mono text-sm text-accent">Experience</p>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            Where I've <span className="text-gradient">worked</span>
          </h2>
        </motion.div>

        <div className="relative border-l border-white/10 pl-8">
          {experience.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative mb-10 last:mb-0"
            >
              <span className="absolute -left-[42px] flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary shadow-glow">
                <Briefcase size={14} />
              </span>
              <div className="rounded-2xl glass p-6 hover:shadow-glow transition-shadow">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold">{exp.role}</h3>
                  <span className="font-mono text-xs text-accent">{exp.period}</span>
                </div>
                <p className="mb-3 text-sm text-white/60">{exp.org}</p>
                <ul className="space-y-1.5 text-sm text-white/70">
                  {exp.points.map((p, pi) => (
                    <li key={pi} className="flex gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
