import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
async function sendMessage(data) {
  const res = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) {
    alert('Message not sent. Please email me directly.')
    throw new Error('Send failed')
  }
}
import SectionHeading from '../components/SectionHeading'
import { personalInfo } from '../data/personalInfo'

function simulateSend() {
  return new Promise((resolve) => setTimeout(() => resolve({ ok: true }), 1200))
}

const contactLinks = [
  {
    icon: Mail,
    label: 'Email',
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    color: '#ff1e38',
  },
  {
    icon: Instagram,
    label: 'Instagram',
    value: 'Instagram Profile',
    href: personalInfo.instagram,
    color: '#f43f5e',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'LinkedIn Profile',
    href: personalInfo.linkedin,
    color: '#fb7185',
  },
]

function validate(form) {
  const errors = {}
  if (!form.name.trim()) errors.name = 'Name is required.'
  if (!form.email.trim()) errors.email = 'Email is required.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = 'Enter a valid email address.'
  if (!form.subject.trim()) errors.subject = 'Subject is required.'
  if (!form.message.trim()) errors.message = 'Message cannot be empty.'
  else if (form.message.trim().length < 15) errors.message = 'Message must be at least 15 characters.'
  return errors
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [touched, setTouched] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (touched[name]) {
      const newErrors = validate({ ...form, [name]: value })
      setErrors((prev) => ({ ...prev, [name]: newErrors[name] }))
    }
  }

  const handleBlur = (e) => {
    const { name } = e.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    const newErrors = validate(form)
    setErrors((prev) => ({ ...prev, [name]: newErrors[name] }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setTouched({ name: true, email: true, subject: true, message: true })
    const validationErrors = validate(form)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    if (status === 'loading') return
    setStatus('loading')
    try {
      await simulateSend()
      setStatus('success')
      setForm({ name: '', email: '', subject: '', message: '' })
      setTouched({})
      setErrors({})
    } catch {
      setStatus('error')
    }
  }

  const inputBase =
    'w-full bg-[rgba(12,12,16,0.9)] border rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none transition-all duration-200'

  const inputClass = (field) =>
    `${inputBase} ${
      errors[field]
        ? 'border-red-500/60 focus:border-red-400'
        : touched[field] && !errors[field]
        ? 'border-emerald-500/40 focus:border-emerald-400'
        : 'border-white/10 focus:border-red-500/50'
    }`

  return (
    <section
      id="contact"
      className="section-padding relative overflow-hidden"
      style={{ background: 'var(--bg-secondary)' }}
    >
      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <SectionHeading
          badge="Get In Touch"
          title="LET'S WORK"
          highlight="TOGETHER"
          subtitle="Need video editing, motion graphics, thumbnails, or multilingual AI dubbing? Let's bring your ideas to life."
        />

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Contact Info */}
          <motion.div
            className="lg:col-span-2 space-y-5"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55 }}
          >
            <div className="glass-card p-6 space-y-3">
              <h3 className="font-display text-lg font-bold uppercase text-white mb-3">
                Direct Connect<span className="text-[#ff1e38]">.</span>
              </h3>
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="flex items-center gap-4 p-3 rounded-xl bg-white/[0.025] border border-white/[0.06] hover:border-red-500/40 hover:bg-red-500/10 transition-all group"
                >
                  <div className="p-2.5 rounded-lg bg-red-500/10 border border-red-500/25">
                    <link.icon size={17} style={{ color: link.color }} />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-zinc-500">{link.label}</p>
                    <p className="text-sm text-zinc-200 group-hover:text-white break-all">{link.value}</p>
                  </div>
                </a>
              ))}
            </div>

            <div className="glass-card p-5 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-red-400">Languages Supported</p>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Tamil • Hindi • Telugu • Kannada • English — available for editing, subtitles, and AI audio dubbing.
              </p>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <div className="glass-card p-7 sm:p-8">
              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center text-center py-12 gap-4"
                  >
                    <div className="w-14 h-14 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
                      <CheckCircle2 size={28} className="text-emerald-400" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-white">Message Sent!</h3>
                    <p className="text-sm text-zinc-400 max-w-sm">
                      Thanks for reaching out! Connect EmailJS or Formspree in Contact.jsx to receive submissions directly in your inbox.
                    </p>
                    <button
                      type="button"
                      className="btn-secondary text-xs uppercase tracking-wider mt-2"
                      onClick={() => setStatus('idle')}
                    >
                      Send Another
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-name" className="block text-xs font-medium text-zinc-400 mb-1.5">
                          Your Name <span className="text-[#ff1e38]">*</span>
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          value={form.name}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          placeholder="Your name"
                          className={inputClass('name')}
                        />
                        {errors.name && (
                          <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                            <AlertCircle size={12} /> {errors.name}
                          </p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="contact-email" className="block text-xs font-medium text-zinc-400 mb-1.5">
                          Email Address <span className="text-[#ff1e38]">*</span>
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          value={form.email}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          placeholder="you@example.com"
                          className={inputClass('email')}
                        />
                        {errors.email && (
                          <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                            <AlertCircle size={12} /> {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-subject" className="block text-xs font-medium text-zinc-400 mb-1.5">
                        Project Type <span className="text-[#ff1e38]">*</span>
                      </label>
                      <input
                        id="contact-subject"
                        name="subject"
                        type="text"
                        value={form.subject}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="YouTube Editing / Motion Graphics / AI Dubbing / Thumbnails"
                        className={inputClass('subject')}
                      />
                      {errors.subject && (
                        <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                          <AlertCircle size={12} /> {errors.subject}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="block text-xs font-medium text-zinc-400 mb-1.5">
                        Project Details <span className="text-[#ff1e38]">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        value={form.message}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="Tell me about your video style, duration, language, and timeline..."
                        className={`${inputClass('message')} resize-none`}
                      />
                      {errors.message && (
                        <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                          <AlertCircle size={12} /> {errors.message}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="btn-primary w-full justify-center uppercase text-xs tracking-[0.15em]"
                    >
                      {status === 'loading' ? (
                        <>
                          <Loader2 size={15} className="animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <Send size={15} />
                          <span>Send Message</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
