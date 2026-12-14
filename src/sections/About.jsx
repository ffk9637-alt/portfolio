import { useState } from 'react'
import { motion } from 'framer-motion'
import { Film, Palette, Languages } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { personalInfo } from '../data/personalInfo'

const specialtyTags = [
  'Video Editing',
  'Motion Graphics',
  '2D Animation',
  'YouTube Videos',
  'Thumbnails',
  'Graphic Design',
  'AI Audio Dubbing',
]

function HangingIdCard() {
  const [hovering, setHovering] = useState(false)
  const [tilt, setTilt] = useState({ x: 3, y: -6 })

  const handleMove = (e) => {
    setHovering(true)
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ x: -ny * 18, y: nx * 20 })
  }

  return (
    <div
      className="relative flex flex-col items-center justify-center py-6 select-none"
      style={{ perspective: 1100 }}
      onMouseMove={handleMove}
      onMouseLeave={() => {
        setHovering(false)
        setTilt({ x: 3, y: -6 })
      }}
    >
      {/* Top Anchor Point + Diagonal Lanyard Wireframe Lines */}
      <div className="relative w-48 h-16 flex items-start justify-center pointer-events-none">
        <motion.span
          animate={{ scale: [1, 1.3, 1], opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-3 h-3 rounded-full bg-[#ff1e38] shadow-[0_0_18px_#ff1e38] z-10"
        />
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 70" fill="none">
          <line x1="100" y1="6" x2="54" y2="70" stroke="rgba(255,30,56,0.6)" strokeWidth="1.5" />
          <line x1="100" y1="6" x2="146" y2="70" stroke="rgba(255,255,255,0.28)" strokeWidth="1.5" />
        </svg>
      </div>

      {/* Continuously Swinging + Mouse-Interactive 3D Lanyard ID Card */}
      <motion.div
        animate={
          hovering
            ? { rotateX: tilt.x, rotateY: tilt.y, rotateZ: 0, y: -4 }
            : {
                rotateX: [2, 5, 2],
                rotateY: [-8, 8, -8],
                rotateZ: [-2.5, 1.5, -2.5],
                y: [0, -6, 0],
              }
        }
        transition={
          hovering
            ? { type: 'spring', stiffness: 180, damping: 16 }
            : { duration: 5.5, repeat: Infinity, ease: 'easeInOut' }
        }
        className="relative w-72 sm:w-80 rounded-3xl overflow-hidden shadow-[0_30px_80px_rgba(220,38,38,0.26)]"
        style={{
          background:
            'linear-gradient(165deg, rgba(220, 38, 38, 0.25) 0%, rgba(16, 16, 22, 0.96) 52%, rgba(7, 7, 9, 0.98) 100%)',
          border: '1px solid rgba(255, 30, 56, 0.4)',
          transformStyle: 'preserve-3d',
          transformOrigin: 'top center',
        }}
      >
        {/* Subtle Glass Sheen Sweep */}
        <motion.div
          animate={{ x: ['-140%', '220%'] }}
          transition={{ duration: 4.5, repeat: Infinity, repeatDelay: 2.5, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent z-30"
        />

        {/* Top Lanyard Slot */}
        <div className="pt-4 pb-2 flex flex-col items-center">
          <div className="w-12 h-1.5 rounded-full bg-white/15 border border-white/10" />
          <span className="mt-2 text-[10px] font-bold uppercase tracking-[0.28em] text-red-400">
            CREATOR PASS • 01
          </span>
        </div>

        {/* Red-backlit Portrait Frame */}
        <div className="relative mx-5 mt-2 rounded-2xl overflow-hidden bg-[#0b0b0f] border border-white/10 pt-3">
          <motion.div
            animate={{ opacity: [0.75, 1, 0.75] }}
            transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 50% 42%, rgba(255, 30, 56, 0.5) 0%, rgba(153, 27, 27, 0.2) 55%, transparent 80%)',
            }}
          />
          <img
            src={`${import.meta.env.BASE_URL}guru-portrait.png`}
            alt="Guru Nishanth"
            className="relative z-10 w-full h-64 object-contain object-bottom"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-12 z-20 pointer-events-none"
            style={{
              background: 'linear-gradient(to top, #0b0b0f 15%, transparent 100%)',
            }}
          />
        </div>

        {/* Card Footer Label */}
        <div className="px-6 py-5 flex items-center justify-between">
          <div>
            <h3 className="font-display text-lg font-extrabold uppercase tracking-tight text-white">
              GURU NISHANTH<span className="text-[#ff1e38]">.</span>
            </h3>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-400 mt-0.5">
              Video Editor • Animator
            </p>
          </div>
          <span className="w-2.5 h-2.5 rounded-full bg-[#ff1e38] shadow-[0_0_12px_#ff1e38] animate-pulse" />
        </div>
      </motion.div>
    </div>
  )
}

export default function About() {
  const focusIcons = { Film, Palette, Languages }

  return (
    <section
      id="about"
      className="section-padding relative overflow-hidden"
      style={{ background: 'var(--bg-primary)' }}
    >
      {/* Ambient crimson glow */}
      <div
        className="absolute -left-24 top-1/3 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(220, 38, 38, 0.14) 0%, transparent 70%)',
          filter: 'blur(70px)',
        }}
      />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Column — Bio + Two Tiers of Pill Badges */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <SectionHeading
              align="left"
              badge="Who I Am"
              title="ABOUT"
              highlight="ME"
            />

            {/* Dark Translucent Bio Block */}
            <div className="glass-card p-6 sm:p-8 space-y-4">
              {personalInfo.aboutBio.map((para, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.08 }}
                  className={`text-sm sm:text-base leading-relaxed ${
                    i === personalInfo.aboutBio.length - 1
                      ? 'text-red-300 font-medium pt-1'
                      : 'text-zinc-300'
                  }`}
                >
                  {para}
                </motion.p>
              ))}
            </div>

            {/* Tier 1: Creative Specialty Tags */}
            <div className="flex flex-wrap gap-2.5 mt-6">
              {specialtyTags.map((tag, idx) => (
                <motion.span
                  key={tag}
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.04 }}
                  whileHover={{ y: -2, scale: 1.05 }}
                  className="tech-tag cursor-default"
                >
                  {tag}
                </motion.span>
              ))}
            </div>

            {/* Tier 2: Multilingual & Focus Area Pills */}
            <div className="grid sm:grid-cols-3 gap-3 mt-5">
              {personalInfo.focusAreas.map((area, idx) => {
                const Icon = focusIcons[area.icon] || Film
                return (
                  <motion.div
                    key={area.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    whileHover={{ y: -3 }}
                    className="rounded-2xl p-4 bg-white/[0.025] border border-white/[0.08] hover:border-red-500/40 transition-colors"
                  >
                    <div className="flex items-center gap-2 mb-1.5">
                      <Icon size={15} className="text-[#ff1e38]" />
                      <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                        {area.title}
                      </h4>
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed">{area.description}</p>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>

          {/* Right Column — 3D Hanging Lanyard ID Card */}
          <motion.div
            className="lg:col-span-5 flex justify-center"
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, delay: 0.15 }}
          >
            <HangingIdCard />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
