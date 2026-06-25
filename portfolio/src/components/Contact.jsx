import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, Github, Linkedin, Download, Send, CheckCircle2 } from 'lucide-react'
import { profile } from '../data'

const contactItems = [
  { Icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { Icon: Phone, label: 'Phone', value: profile.phone, href: `tel:${profile.phone}` },
  { Icon: Linkedin, label: 'LinkedIn', value: 'ramya-kannan', href: profile.linkedin },
  { Icon: Github, label: 'GitHub', value: 'RamyaKannan2005', href: profile.github },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <section id="contact" className="section-pad relative">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <p className="font-mono text-sm text-accent">Contact</p>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            Let's <span className="text-gradient">build something</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-white/60">
            Open to entry-level Software Developer roles, collaborations, and conversations about ML and software.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            {contactItems.map(({ Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                className="flex items-center gap-4 rounded-2xl glass p-5 transition-shadow hover:shadow-glow"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent">
                  <Icon size={18} />
                </span>
                <div>
                  <p className="text-xs text-white/50">{label}</p>
                  <p className="text-sm font-medium">{value}</p>
                </div>
              </a>
            ))}

            <a
              href={profile.resumeFile}
              download
              className="flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-primary via-secondary to-accent p-5 text-sm font-semibold shadow-glow"
            >
              <Download size={18} /> Download Resume
            </a>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            onSubmit={handleSubmit}
            className="space-y-4 rounded-2xl glass p-6"
          >
            <div>
              <label htmlFor="name" className="mb-1.5 block text-sm text-white/60">Name</label>
              <input
                id="name"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                className="w-full rounded-xl bg-white/5 px-4 py-3 text-sm text-white outline-none ring-1 ring-white/10 focus:ring-accent transition-shadow"
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm text-white/60">Email</label>
              <input
                id="email"
                type="email"
                name="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full rounded-xl bg-white/5 px-4 py-3 text-sm text-white outline-none ring-1 ring-white/10 focus:ring-accent transition-shadow"
              />
            </div>
            <div>
              <label htmlFor="message" className="mb-1.5 block text-sm text-white/60">Message</label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about the opportunity or idea..."
                className="w-full resize-none rounded-xl bg-white/5 px-4 py-3 text-sm text-white outline-none ring-1 ring-white/10 focus:ring-accent transition-shadow"
              />
            </div>
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-secondary px-6 py-3 text-sm font-semibold shadow-glow"
            >
              {sent ? <CheckCircle2 size={18} /> : <Send size={18} />}
              {sent ? 'Opening your mail app...' : 'Send Message'}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
