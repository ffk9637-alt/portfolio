import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowRight, MessageCircle, Instagram, Mail, Sparkles } from 'lucide-react'
import { personalInfo } from '../data/personalInfo'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.25 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
}

// Angle-cut glass panels + moving red glow behind the front page
const PANELS = [
  { clip: 'polygon(0 0, 46% 0, 33% 48%, 0 60%)', from: { x: -140, y: -60 }, fill: 'linear-gradient(135deg, rgba(255,255,255,0.09), rgba(255,255,255,0.01))' },
  { clip: 'polygon(0 63%, 33% 52%, 47% 100%, 0 100%)', from: { x: -140, y: 80 }, fill: 'linear-gradient(45deg, rgba(127,29,29,0.28), rgba(255,255,255,0.02))' },
  { clip: 'polygon(48% 0, 100% 0, 100% 100%, 50% 100%, 36% 50%)', from: { x: 180, y: 0 }, fill: 'linear-gradient(200deg, rgba(220,38,38,0.55), rgba(127,29,29,0.25) 55%, rgba(10,10,12,0.2))' },
]

const SMOKE = [
  { left: '52%', top: '5%', size: 420, time: 9 },
  { left: '70%', top: '35%', size: 480, time: 12 },
  { left: '45%', top: '55%', size: 360, time: 10 },
]

// One layer that follows the mouse or finger. Bigger depth = moves more
function Layer({ mx, my, depth, children }) {
  const x = useTransform(mx, (v) => v * depth)
  const y = useTransform(my, (v) => v * depth)
  return (
    <motion.div className="absolute inset-0" style={{ x, y }}>
      {children}
    </motion.div>
  )
}

function AnglePanels() {
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const mx = useSpring(rawX, { stiffness: 70, damping: 18 })
  const my = useSpring(rawY, { stiffness: 70, damping: 18 })

  useEffect(() => {
    // -0.5 (left / top) to 0.5 (right / bottom)
    const move = (point) => {
      rawX.set(point.clientX / window.innerWidth - 0.5)
      rawY.set(point.clientY / window.innerHeight - 0.5)
    }
    const onPointer = (e) => move(e)
    const onTouch = (e) => move(e.touches[0])
    window.addEventListener('pointermove', onPointer)
    window.addEventListener('touchstart', onTouch, { passive: true })
    window.addEventListener('touchmove', onTouch, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onPointer)
      window.removeEventListener('touchstart', onTouch)
      window.removeEventListener('touchmove', onTouch)
    }
  }, [rawX, rawY])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {PANELS.map((panel, i) => (
        <Layer key={i} mx={mx} my={my} depth={[40, 70, -55][i]}>
        <motion.div
          className="absolute inset-x-0 bottom-3 top-20"
          initial={{ opacity: 0, ...panel.from }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 1, delay: 0.15 + i * 0.18, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* bright edge */}
          <div className="absolute inset-0" style={{ clipPath: panel.clip, background: 'rgba(255,120,120,0.35)' }} />
          {/* panel face, slightly inset so the edge shows */}
          <div className="absolute inset-0" style={{ clipPath: panel.clip, background: '#0b0a0d', transform: 'scale(0.994)' }} />
          <div className="absolute inset-0" style={{ clipPath: panel.clip, background: panel.fill, transform: 'scale(0.994)' }} />
        </motion.div>
        </Layer>
      ))}

      <Layer mx={mx} my={my} depth={-110}>
      {SMOKE.map((smoke, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            left: smoke.left,
            top: smoke.top,
            width: smoke.size,
            height: smoke.size,
            background: 'radial-gradient(circle, rgba(255,30,56,0.45), transparent 68%)',
            filter: 'blur(45px)',
            mixBlendMode: 'screen',
          }}
          animate={{ x: [0, 60, -40, 0], y: [0, -50, 30, 0], scale: [1, 1.25, 0.9, 1] }}
          transition={{ duration: smoke.time, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
      </Layer>

      {/* light sweep */}
      <motion.div
        className="absolute -top-20 h-[140%] w-24 rotate-[22deg]"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.09), transparent)' }}
        animate={{ left: ['-20%', '120%'] }}
        transition={{ duration: 3.5, repeat: Infinity, repeatDelay: 2.5, ease: 'easeInOut' }}
      />
    </div>
  )
}

function SpotlightPortrait({ scrollYProgress }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 65])

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ x: -ny * 12, y: nx * 14 })
  }

  return (
    <motion.div
      className="relative w-full max-w-md lg:max-w-lg mx-auto flex items-end justify-center select-none"
      initial={{ opacity: 0, scale: 0.9, y: 28 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      style={{ y: parallaxY, perspective: 1100 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
    >
      {/* Pulsing Swirling Crimson Nebula Backdrop */}
      <motion.div
        animate={{ scale: [1, 1.09, 1], opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-4 rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(255, 30, 56, 0.45) 0%, rgba(185, 28, 28, 0.22) 42%, transparent 72%)',
          filter: 'blur(42px)',
        }}
      />

      {/* 3D Tilted & Gently Floating Portrait */}
      <motion.div
        animate={{
          rotateX: tilt.x,
          rotateY: tilt.y,
          y: [0, -7, 0],
        }}
        transition={{
          rotateX: { type: 'spring', stiffness: 180, damping: 18 },
          rotateY: { type: 'spring', stiffness: 180, damping: 18 },
          y: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="relative z-10 w-full flex justify-center pt-4"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <img
        src={`${import.meta.env.BASE_URL}guru-portrait.png`}
          alt="Guru Nishanth — Video Editor & Animator"
          style={{ maskImage: 'linear-gradient(to top, transparent, black 22%)', WebkitMaskImage: 'linear-gradient(to top, transparent, black 22%)' }}
          className="relative z-10 w-[86%] sm:w-[82%] max-h-[520px] object-contain object-bottom drop-shadow-[0_20px_45px_rgba(220,38,38,0.35)]"
        />

        {/* Floating Experience Badge */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0, y: [0, -5, 0] }}
          transition={{
            opacity: { delay: 0.9, duration: 0.5 },
            x: { delay: 0.9, duration: 0.5 },
            y: { duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 1.2 },
          }}
          className="hidden sm:flex items-center gap-2 absolute right-2 top-12 z-30 px-3.5 py-2 rounded-full bg-black/75 border border-red-500/35 backdrop-blur-md shadow-[0_0_24px_rgba(220,38,38,0.28)]"
        >
          <Sparkles size={13} className="text-[#ff1e38]" />
          <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-200">
            1–2 Yrs Exp
          </span>
        </motion.div>

        {/* Floating Multilingual Badge */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0, y: [0, 5, 0] }}
          transition={{
            opacity: { delay: 1.05, duration: 0.5 },
            x: { delay: 1.05, duration: 0.5 },
            y: { duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 1.4 },
          }}
          className="hidden sm:flex items-center gap-2 absolute left-0 bottom-16 z-30 px-3.5 py-2 rounded-full bg-black/75 border border-white/15 backdrop-blur-md"
        >
          <span className="w-2 h-2 rounded-full bg-[#ff1e38] animate-pulse" />
          <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-200">
            5 Languages • AI Dubbing
          </span>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

export default function Hero() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const scrollTo = (href) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen flex items-center pt-20 pb-12 overflow-hidden"
      style={{ background: 'var(--gradient-hero)' }}
    >
      {/* Subtle dark grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,30,56,0.18) 1px, transparent 0)',
          backgroundSize: '42px 42px',
        }}
      />

      <AnglePanels />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* Left Column */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-6 text-center lg:text-left"
          >
            {/* Status Pill */}
            <motion.div variants={itemVariants}>
              <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] px-4 py-2 rounded-full bg-red-500/10 border border-red-500/30 text-red-300">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff1e38] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#ff1e38]" />
                </span>
                {personalInfo.availability}
              </span>
            </motion.div>

            {/* Giant Bold Display Name */}
            <motion.h1
              variants={itemVariants}
              className="font-display text-5xl sm:text-6xl xl:text-7xl font-extrabold uppercase tracking-tight text-white mt-6 leading-[0.98]"
            >
              GURU
              <br />
              <span className="gradient-text">NISHANTH</span>
              <span className="text-[#ff1e38]">.</span>
            </motion.h1>

            {/* Role Subtitle */}
            <motion.p
              variants={itemVariants}
              className="mt-5 text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-red-400"
            >
              VIDEO EDITOR &nbsp;|&nbsp; ANIMATOR &nbsp;|&nbsp; CREATIVE DESIGNER
            </motion.p>

            {/* Concise Bio */}
            <motion.p
              variants={itemVariants}
              className="text-zinc-400 mt-5 max-w-xl text-sm sm:text-base leading-relaxed mx-auto lg:mx-0"
            >
              {personalInfo.shortBio}
            </motion.p>

            {/* Primary & Secondary Pill CTAs */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-4 mt-8 justify-center lg:justify-start"
            >
              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => scrollTo('#projects')}
                className="btn-primary uppercase text-xs tracking-[0.15em]"
                id="hero-explore-btn"
              >
                <span>Explore Works</span>
                <ArrowRight size={15} />
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => scrollTo('#contact')}
                className="btn-secondary uppercase text-xs tracking-[0.15em]"
                id="hero-contact-btn"
              >
                <MessageCircle size={15} />
                <span>Contact Me</span>
              </motion.button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-3 mt-8 justify-center lg:justify-start"
            >
              <span className="text-[11px] text-zinc-500 uppercase tracking-[0.2em]">Connect</span>
              <div className="h-px w-8 bg-zinc-800" />
              <a
                href={personalInfo.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-medium text-zinc-300 hover:text-white px-3.5 py-2 rounded-full border border-white/10 hover:border-red-500/40 hover:bg-red-500/10 transition-all"
              >
                <Instagram size={14} className="text-[#ff1e38]" />
                Instagram
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center gap-2 text-xs font-medium text-zinc-300 hover:text-white px-3.5 py-2 rounded-full border border-white/10 hover:border-red-500/40 hover:bg-red-500/10 transition-all"
              >
                <Mail size={14} className="text-[#ff1e38]" />
                Email
              </a>
            </motion.div>
          </motion.div>

          {/* Right Column — 3D Spotlight Cutout Portrait */}
          <div className="lg:col-span-6 flex items-end justify-center">
            <SpotlightPortrait scrollYProgress={scrollYProgress} />
          </div>
        </div>
      </div>
    </section>
  )
}
