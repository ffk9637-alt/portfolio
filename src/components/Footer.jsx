import { motion } from 'framer-motion'
import { Instagram, Linkedin, Mail, ArrowUp } from 'lucide-react'
import { personalInfo } from '../data/personalInfo'

const footerLinks = [
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
  const scrollTo = (href) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <footer
      className="relative pt-14 pb-8"
      style={{ borderTop: '1px solid rgba(255, 30, 56, 0.16)', background: '#070709' }}
    >
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-10 border-b border-white/[0.06]">
          <div>
            <h3 className="font-display text-2xl font-extrabold uppercase text-white">
              GURU NISHANTH<span className="text-[#ff1e38]">.</span>
            </h3>
            <p className="text-zinc-400 text-xs uppercase tracking-[0.18em] mt-1">
              Video Editor • Animator • Creative Designer
            </p>
          </div>

          <div className="flex flex-wrap gap-5">
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault()
                  scrollTo(link.href)
                }}
                className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-400 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a
              href={personalInfo.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="p-2.5 rounded-full bg-white/5 border border-white/10 text-zinc-300 hover:text-white hover:border-red-500/40 hover:bg-red-500/15 transition-all"
            >
              <Instagram size={16} />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2.5 rounded-full bg-white/5 border border-white/10 text-zinc-300 hover:text-white hover:border-red-500/40 hover:bg-red-500/15 transition-all"
            >
              <Linkedin size={16} />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              aria-label="Email"
              className="p-2.5 rounded-full bg-white/5 border border-white/10 text-zinc-300 hover:text-white hover:border-red-500/40 hover:bg-red-500/15 transition-all"
            >
              <Mail size={16} />
            </a>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6">
          <p className="text-zinc-500 text-xs">
            © {new Date().getFullYear()} Guru Nishanth. Turning ideas into visual experiences.
          </p>
          <motion.button
            type="button"
            onClick={scrollToTop}
            whileHover={{ y: -2 }}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-zinc-400 hover:text-white px-4 py-2 rounded-full border border-white/10 hover:border-red-500/40 transition-all"
          >
            <ArrowUp size={13} />
            Back to top
          </motion.button>
        </div>
      </div>
    </footer>
  )
}
