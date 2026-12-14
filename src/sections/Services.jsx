import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus, ArrowUpRight } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

const services = [
  {
    id: '01',
    title: 'YouTube Video Editing & Retention Cuts',
    badge: 'Most Popular',
    cta: 'Custom Quote',
    details:
      'Long-form YouTube edits designed for high audience retention: strong intro hooks, seamless cuts, B-roll, SFX, color grading, and engaging pacing.',
  },
  {
    id: '02',
    title: 'Motion Graphics & 2D Animation',
    badge: 'After Effects',
    cta: 'Custom Quote',
    details:
      'Custom 2D animations, explainer graphics, kinetic typography, animated lower thirds, HUD overlays, and smooth scene transitions.',
  },
  {
    id: '03',
    title: 'High-CTR Thumbnails & Graphic Design',
    badge: 'Photoshop & AI',
    cta: 'Per Project',
    details:
      'Eye-catching YouTube thumbnails, social media carousels, posters, and brand graphics built to maximize clicks and visual consistency.',
  },
  {
    id: '04',
    title: 'Multilingual AI Audio Dubbing (Sarvam AI)',
    badge: '5 Languages',
    cta: 'Custom Quote',
    details:
      'Scale your videos across Tamil, Hindi, Telugu, Kannada, and English with natural AI voice generation, translation timing, and clean audio mixing.',
  },
  {
    id: '05',
    title: 'Instagram Reels, Shorts & Brand Promos',
    badge: 'Fast Turnaround',
    cta: 'Package Deal',
    details:
      'Vertical short-form edits with beat-synced cuts, viral captions, speed ramps, and crisp visual polish tailored for Reels & YouTube Shorts.',
  },
]

export default function Services() {
  const [openId, setOpenId] = useState('01')

  const scrollToContact = () => {
    const el = document.querySelector('#contact')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="services"
      className="section-padding relative overflow-hidden"
      style={{ background: 'var(--bg-secondary)' }}
    >
      <div
        className="absolute right-0 top-1/3 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(220, 38, 38, 0.14) 0%, transparent 70%)',
          filter: 'blur(75px)',
        }}
      />

      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        <SectionHeading
          badge="What I Offer"
          title="SERVICES &"
          highlight="PRICING"
          subtitle="Flexible packages tailored to your content goals, turnaround time, and creative vision."
        />

        <div className="space-y-4">
          {services.map((service, index) => {
            const isOpen = openId === service.id
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -24 : 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ scale: 1.01 }}
                className={`relative rounded-3xl transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'bg-[rgba(28,12,16,0.92)] border border-red-500/45 shadow-[0_0_35px_rgba(220,38,38,0.2)]'
                    : 'bg-[rgba(15,15,21,0.82)] border border-white/[0.08] hover:border-red-500/35 hover:shadow-[0_0_25px_rgba(220,38,38,0.12)]'
                }`}
              >
                {/* Active Crimson Glow Sweep */}
                {isOpen && (
                  <motion.div
                    initial={{ x: '-100%' }}
                    animate={{ x: '180%' }}
                    transition={{ duration: 1.6, ease: 'easeInOut' }}
                    className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-red-500/15 to-transparent"
                  />
                )}

                <div
                  onClick={() => setOpenId(isOpen ? null : service.id)}
                  className="px-6 py-5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-4 cursor-pointer relative z-10"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="font-mono text-xs font-bold text-red-400/80">
                      {service.id}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-base sm:text-lg font-bold text-white truncate sm:whitespace-normal">
                        {service.title}
                      </h3>
                      <span className="inline-block mt-1 text-[10px] font-bold uppercase tracking-[0.18em] text-red-400">
                        {service.badge}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 ml-auto">
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={(e) => {
                        e.stopPropagation()
                        scrollToContact()
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[11px] font-bold uppercase tracking-[0.14em] bg-red-500/15 text-red-200 border border-red-500/35 hover:bg-[#ff1e38] hover:text-white transition-all"
                    >
                      <span>{service.cta}</span>
                      <ArrowUpRight size={13} />
                    </motion.button>

                    <motion.button
                      type="button"
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.25 }}
                      aria-label={isOpen ? 'Collapse service' : 'Expand service'}
                      className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all ${
                        isOpen
                          ? 'bg-[#ff1e38] border-[#ff1e38] text-white shadow-[0_0_16px_rgba(255,30,56,0.5)]'
                          : 'bg-white/5 border-white/15 text-zinc-300 hover:border-red-500/50'
                      }`}
                    >
                      {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                    </motion.button>
                  </div>
                </div>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-1 pl-14 border-t border-white/[0.06]">
                        <p className="text-sm text-zinc-300 leading-relaxed max-w-3xl">
                          {service.details}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
