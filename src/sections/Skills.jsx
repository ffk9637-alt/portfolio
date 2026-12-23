import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import SkillCard from '../components/SkillCard'
import { skillsData } from '../data/skills'

const creativeStack = [
  { name: 'Premiere Pro', logo: `${import.meta.env.BASE_URL}logos/premiere-pro.png`, icon: '🎬', glow: '#9999ff' },
  { name: 'After Effects', logo: `${import.meta.env.BASE_URL}logos/after-effects.png`, icon: '✨', glow: '#cf96fd' },
  { name: 'DaVinci Resolve', logo: `${import.meta.env.BASE_URL}logos/davinci-resolve.png`, icon: '🎞️', glow: '#38bdf8' },
  { name: 'Photoshop', logo: `${import.meta.env.BASE_URL}logos/photoshop.png`, icon: '🎨', glow: '#31a8ff' },
  { name: 'Illustrator', logo: `${import.meta.env.BASE_URL}logos/illustrator.png`, icon: '🖌️', glow: '#ff9a00' },
  { name: '2D Animation', icon: '🎥', glow: '#f43f5e' },
  { name: 'Sarvam AI', icon: '🌐', glow: '#10b981' },
  { name: 'AI Dubbing', icon: '🤖', glow: '#ff1e38' },
  { name: 'Thumbnails', icon: '🖼️', glow: '#f59e0b' },
]

export default function Skills() {
  return (
    <section
      id="skills"
      className="section-padding relative overflow-hidden"
      style={{ background: 'var(--bg-primary)' }}
    >
      <div
        className="absolute left-1/2 -translate-x-1/2 bottom-10 w-[640px] h-[280px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(220, 38, 38, 0.14) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <SectionHeading
          badge="What I Know"
          title="TECHNICAL"
          highlight="SKILLS"
          subtitle="A curated overview of the creative tools and technologies I use to produce engaging digital content."
        />

        {/* 2x2 Grid of 4 Skill Categories */}
        <div className="grid sm:grid-cols-2 gap-6">
          {skillsData.map((category, index) => (
            <SkillCard
              key={category.category}
              category={category.category}
              skills={category.skills}
              color={category.color}
              index={index}
            />
          ))}
        </div>

        {/* MY CREATIVE STACK — 9 Square Rounded Glassmorphic Icon Tiles */}
        <div className="mt-20">
          <div className="text-center mb-10">
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-white">
              MY CREATIVE <span className="gradient-text-red">STACK</span>
              <span className="text-[#ff1e38]">.</span>
            </h3>
          </div>

          <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
            {creativeStack.map((item, idx) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 20, scale: 0.86 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ type: 'spring', stiffness: 210, damping: 18, delay: idx * 0.05 }}
                whileHover={{
                  y: -6,
                  scale: 1.08,
                  boxShadow: `0 16px 35px ${item.glow}33`,
                }}
                className="w-24 sm:w-28 h-24 sm:h-28 rounded-2xl bg-[rgba(15,15,21,0.85)] border border-white/[0.08] hover:border-red-500/45 flex flex-col items-center justify-center gap-2 p-3 transition-colors cursor-default shadow-lg"
              >
                <motion.span
                  animate={{ y: [0, -3, 0] }}
                  transition={{ duration: 3 + (idx % 3) * 0.5, repeat: Infinity, ease: 'easeInOut', delay: idx * 0.15 }}
                  className="text-2xl sm:text-3xl drop-shadow"
                  style={{ filter: `drop-shadow(0 0 12px ${item.glow}80)` }}
                  role="img"
                  aria-label={item.name}
                >
                  {item.logo ? (
                    <img src={item.logo} alt="" width="36" height="36" className="w-8 h-8 sm:w-9 sm:h-9 object-contain" loading="lazy" />
                  ) : (
                    item.icon
                  )}
                </motion.span>
                <span className="text-[11px] font-medium text-zinc-300 text-center leading-tight">
                  {item.name}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
