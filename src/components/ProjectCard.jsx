import { useState } from 'react'
import { motion } from 'framer-motion'
import { Play, ArrowUpRight, Film } from 'lucide-react'

export default function ProjectCard({ project, index }) {
  const isRedHighlight = project.accent === 'red'
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false })

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const px = ((e.clientX - rect.left) / rect.width) * 100
    const py = ((e.clientY - rect.top) / rect.height) * 100
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ x: -ny * 7, y: nx * 8 })
    setSpot({ x: px, y: py, active: true })
  }

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 })
    setSpot((prev) => ({ ...prev, active: false }))
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 32, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 950 }}
      className="h-full"
    >
      <motion.article
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={{ rotateX: tilt.x, rotateY: tilt.y }}
        transition={{ type: 'spring', stiffness: 220, damping: 20 }}
        className="group relative rounded-2xl overflow-hidden flex flex-col h-full transition-shadow duration-300"
        style={{
          background: isRedHighlight
            ? 'linear-gradient(155deg, rgba(220, 38, 38, 0.14) 0%, rgba(15, 15, 21, 0.9) 55%)'
            : 'rgba(15, 15, 21, 0.84)',
          border: isRedHighlight
            ? '1px solid rgba(255, 30, 56, 0.28)'
            : '1px solid rgba(255, 255, 255, 0.08)',
          boxShadow: spot.active
            ? '0 24px 60px rgba(220, 38, 38, 0.22)'
            : isRedHighlight
              ? '0 20px 50px rgba(220, 38, 38, 0.08)'
              : '0 20px 50px rgba(0, 0, 0, 0.35)',
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Cursor-Following Crimson Spotlight */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: spot.active ? 1 : 0,
            background: `radial-gradient(300px circle at ${spot.x}% ${spot.y}%, rgba(255, 30, 56, 0.18), transparent 70%)`,
          }}
        />

        {/* Top Crimson Accent Line */}
        <div
          className="h-[2px] w-full opacity-70 group-hover:opacity-100 transition-opacity"
          style={{
            background: 'linear-gradient(90deg, #ff1e38 0%, rgba(255,30,56,0.2) 60%, transparent 100%)',
          }}
        />

        {/* Giant Watermarked Index Numeral */}
        <span className="font-display pointer-events-none select-none absolute -top-2 right-4 text-6xl font-extrabold tracking-tighter text-white/[0.04] group-hover:text-red-500/[0.14] transition-colors">
          {project.id}
        </span>

        <div className="p-6 flex flex-col flex-1 relative z-10">
          {/* Category + Index Pill */}
          <div className="flex items-center justify-between gap-2 mb-4">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-red-400">
              <Film size={12} className="text-[#ff1e38]" />
              {project.category}
            </span>
            <span className="font-mono text-xs font-semibold text-zinc-500">#{project.id}</span>
          </div>

          {/* Title */}
          <h3 className="font-display text-lg sm:text-xl font-bold text-white leading-snug mb-3 group-hover:text-red-200 transition-colors">
            {project.title}
          </h3>

          {/* Description */}
          <p className="text-zinc-400 text-sm leading-relaxed mb-6 flex-1">
            {project.description}
          </p>

          {/* Tool Pills */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tools.map((tool) => (
              <span key={tool} className="tech-tag">
                {tool}
              </span>
            ))}
          </div>

          {/* Action Row */}
          <div className="pt-4 border-t border-white/[0.07] flex items-center justify-between">
            {project.videoUrl ? (
              <a
                href={project.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-white bg-red-600/20 hover:bg-red-600 border border-red-500/40 px-4 py-2 rounded-full transition-all"
              >
                <Play size={12} fill="currentColor" />
                <span>Watch Work</span>
                <ArrowUpRight size={13} />
              </a>
            ) : (
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-zinc-400 hover:text-red-400 transition-colors"
              >
                <Play size={12} className="text-[#ff1e38]" />
                <span>Request Sample</span>
                <ArrowUpRight size={13} />
              </a>
            )}
            <span className="text-[10px] uppercase tracking-[0.18em] text-zinc-600">
              {project.videoUrl ? 'Live Link' : 'Add Link in projects.js'}
            </span>
          </div>
        </div>
      </motion.article>
    </motion.div>
  )
}
