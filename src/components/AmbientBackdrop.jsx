import { motion, useScroll, useSpring } from 'framer-motion'

const globalEmbers = [
  { left: '6%', top: '88%', size: 3, duration: 7.5, delay: 0 },
  { left: '14%', top: '92%', size: 4, duration: 8.2, delay: 1.4 },
  { left: '23%', top: '85%', size: 2.5, duration: 6.8, delay: 2.3 },
  { left: '34%', top: '94%', size: 3.5, duration: 9.0, delay: 0.6 },
  { left: '46%', top: '90%', size: 3, duration: 7.2, delay: 3.1 },
  { left: '58%', top: '87%', size: 4.5, duration: 8.6, delay: 1.8 },
  { left: '69%', top: '93%', size: 3, duration: 7.9, delay: 0.9 },
  { left: '78%', top: '89%', size: 3.5, duration: 6.4, delay: 2.7 },
  { left: '88%', top: '91%', size: 4, duration: 8.1, delay: 1.1 },
  { left: '95%', top: '86%', size: 2.5, duration: 7.4, delay: 3.5 },
]

export default function AmbientBackdrop() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 })

  return (
    <>
      {/* Top Crimson Laser Scroll Progress Bar */}
      <motion.div
        style={{ scaleX, transformOrigin: '0%' }}
        className="fixed top-0 left-0 right-0 h-[2px] z-[60] bg-gradient-to-r from-[#dc2626] via-[#ff1e38] to-[#fb7185] shadow-[0_0_12px_#ff1e38]"
      />

      {/* Global Rising Red Ember Particles & Subtle Nebula */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-[1]">
        {globalEmbers.map((e, idx) => (
          <motion.span
            key={idx}
            className="absolute rounded-full bg-[#ff1e38]"
            style={{
              left: e.left,
              top: e.top,
              width: e.size,
              height: e.size,
              boxShadow: '0 0 10px rgba(255, 30, 56, 0.9)',
            }}
            animate={{
              y: [0, -520],
              x: [0, idx % 2 === 0 ? 18 : -18, 0],
              opacity: [0, 0.75, 0.4, 0],
              scale: [0.8, 1.15, 0.5],
            }}
            transition={{
              duration: e.duration,
              delay: e.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        ))}
      </div>
    </>
  )
}
