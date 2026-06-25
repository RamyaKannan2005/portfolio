import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Download, ArrowDown } from 'lucide-react'
import { profile } from '../data'

const roles = [
  'AI & Machine Learning Engineer',
  'Deep Learning Enthusiast',
  'Full-Stack Developer',
]

function useTyping(words, speed = 70, pause = 1600) {
  const [text, setText] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[wordIndex % words.length]
    let timeout

    if (!deleting && text.length < current.length) {
      timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), speed)
    } else if (!deleting && text.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => setText(current.slice(0, text.length - 1)), speed / 2)
    } else if (deleting && text.length === 0) {
      setDeleting(false)
      setWordIndex((i) => i + 1)
    }
    return () => clearTimeout(timeout)
  }, [text, deleting, wordIndex, words, speed, pause])

  return text
}

export default function Hero() {
  const typed = useTyping(roles)

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-gradient-animated pt-24"
    >
      <div className="absolute -top-20 left-1/4 h-72 w-72 rounded-full bg-primary/20 blur-3xl animate-float" />
      <div className="absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-secondary/20 blur-3xl animate-float [animation-delay:2s]" />
      <div className="absolute top-1/3 right-10 h-40 w-40 rounded-full bg-accent/20 blur-3xl animate-float [animation-delay:1s]" />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-[1.2fr_0.8fr]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-4 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-sm text-accent">
            <span className="h-2 w-2 rounded-full bg-accent animate-pulse-slow" />
            Open to Software Developer roles
          </p>

          <h1 className="font-display text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
            Hi, I'm <span className="text-gradient">{profile.name}</span>
          </h1>

          <div className="mt-3 h-9 font-mono text-lg text-primary sm:text-xl">
            {typed}
            <span className="ml-1 inline-block w-[2px] animate-pulse bg-accent">&nbsp;</span>
          </div>

          <p className="mt-6 max-w-xl text-base text-white/70 sm:text-lg">{profile.intro}</p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <motion.a
              href={profile.resumeFile}
              download
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-primary to-secondary px-6 py-3 font-medium shadow-glow"
            >
              <Download size={18} /> Download Resume
            </motion.a>
            <motion.button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-2 rounded-xl glass px-6 py-3 font-medium text-white/90 hover:text-white"
            >
              <Mail size={18} /> Contact Me
            </motion.button>
          </div>

          <div className="mt-8 flex items-center gap-4">
            {[
              { Icon: Github, href: profile.github, label: 'GitHub' },
              { Icon: Linkedin, href: profile.linkedin, label: 'LinkedIn' },
              { Icon: Mail, href: `mailto:${profile.email}`, label: 'Email' },
            ].map(({ Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                whileHover={{ y: -4, scale: 1.1 }}
                className="flex h-10 w-10 items-center justify-center rounded-full glass text-white/80 hover:text-accent"
              >
                <Icon size={18} />
              </motion.a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative mx-auto"
        >
          <div className="absolute inset-0 -z-10 rounded-full bg-gradient-to-br from-primary via-secondary to-accent opacity-40 blur-2xl" />
          <div className="relative flex h-56 w-56 items-center justify-center rounded-full glass shadow-glow sm:h-72 sm:w-72">
            <span className="font-display text-6xl font-bold text-gradient sm:text-7xl">RK</span>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      >
        <ArrowDown size={22} />
      </motion.div>
    </section>
  )
}
