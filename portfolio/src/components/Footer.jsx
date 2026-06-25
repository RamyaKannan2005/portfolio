import { Github, Linkedin, Mail, Heart } from 'lucide-react'
import { profile } from '../data'

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-surface/40 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 text-center sm:flex-row sm:justify-between sm:text-left">
        <p className="font-display text-sm text-white/60">
          © {new Date().getFullYear()} {profile.name}. Built with React &amp; Tailwind.
        </p>

        <div className="flex items-center gap-4">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="text-white/60 hover:text-accent">
            <Github size={18} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-white/60 hover:text-accent">
            <Linkedin size={18} />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email" className="text-white/60 hover:text-accent">
            <Mail size={18} />
          </a>
        </div>

        <p className="flex items-center gap-1.5 text-xs text-white/40">
          Made with <Heart size={12} className="text-secondary" fill="currentColor" /> in Tamil Nadu
        </p>
      </div>
    </footer>
  )
}
