import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import ProjectCard from '../components/ProjectCard'
import { projectsData, kpiMetrics } from '../data/projects'

function AnimatedCounter({ value, suffix }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    const duration = 1100
    const start = performance.now()
    let rafId

    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(eased * value))
      if (progress < 1) rafId = requestAnimationFrame(step)
    }

    rafId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafId)
  }, [inView, value])

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  )
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="section-padding relative overflow-hidden"
      style={{ background: 'var(--bg-secondary)' }}
    >
      {/* Crimson Nebula Glow */}
      <div
        className="absolute top-24 left-1/2 -translate-x-1/2 w-[700px] h-[340px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(220, 38, 38, 0.16) 0%, transparent 70%)',
          filter: 'blur(70px)',
        }}
      />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        {/* KPI Metrics Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-3xl mx-auto mb-20">
          {kpiMetrics.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card glass-card-hover p-6 text-center"
            >
              <div className="font-display text-4xl sm:text-5xl font-extrabold text-white">
                <AnimatedCounter value={item.value} suffix={item.suffix} />
              </div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-red-400 mt-2">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Section Heading */}
        <SectionHeading
          badge="My Work"
          title="PROJECTS"
          subtitle="Selected video edits, 2D motion graphics, thumbnails, and multilingual AI-dubbed productions."
        />

        {/* Numbered Bento Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projectsData.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
