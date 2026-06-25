import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { education } from '../data'

export default function Education() {
  return (
    <section id="education" className="section-pad relative">
      <div className="mx-auto max-w-4xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="font-mono text-sm text-accent">Education</p>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            Academic <span className="text-gradient">journey</span>
          </h2>
        </motion.div>

        <div className="relative border-l border-white/10 pl-8">
          {education.map((ed, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative mb-10 last:mb-0"
            >
              <span className="absolute -left-[42px] flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-secondary to-accent shadow-glow-purple">
                <GraduationCap size={14} />
              </span>
              <div className="rounded-2xl glass p-6 hover:shadow-glow-purple transition-shadow">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold">{ed.degree}</h3>
                  <span className="font-mono text-xs text-accent">{ed.period}</span>
                </div>
                <p className="mt-1 text-sm text-white/60">{ed.school}</p>
                <p className="mt-2 text-sm font-medium text-white/80">{ed.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
