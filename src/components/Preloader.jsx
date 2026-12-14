import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Preloader({ onComplete }) {
  const [count, setCount] = useState(0)
  const [glitching, setGlitching] = useState(false)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const duration = 1150
    const start = performance.now()
    let rafId

    const finish = () => {
      setGlitching(true)
      setTimeout(() => {
        setVisible(false)
        if (onComplete) onComplete()
      }, 280)
    }

    const tick = (now) => {
      const elapsed = now - start
      const progress = Math.min(1, elapsed / duration)
      const eased = 1 - Math.pow(1 - progress, 3)
      const value = Math.round(eased * 100)
      setCount(value)

      if (progress < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        setTimeout(finish, 140)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [onComplete])

  const handleSkip = () => {
    setGlitching(true)
    setTimeout(() => {
      setVisible(false)
      if (onComplete) onComplete()
    }, 180)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="fixed inset-0 z-[100] flex flex-col justify-between p-8 sm:p-14 bg-[#070709] overflow-hidden"
        >
          {/* Crimson backdrop glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, rgba(220, 38, 38, 0.16) 0%, rgba(7, 7, 9, 0) 65%)',
            }}
          />

          {/* Horizontal Red Glitch / Scanline Flash at 100% */}
          {glitching && (
            <div className="absolute inset-0 pointer-events-none z-30">
              <motion.div
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: [0, 1.1, 1], opacity: [0, 1, 0.3] }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="absolute left-0 right-0 top-[47%] h-[3px] bg-gradient-to-r from-transparent via-[#ff1e38] to-transparent shadow-[0_0_24px_#ff1e38]"
              />
              <motion.div
                initial={{ x: '-20%', opacity: 0 }}
                animate={{ x: ['-20%', '15%', '0%'], opacity: [0, 0.9, 0] }}
                transition={{ duration: 0.24 }}
                className="absolute left-[10%] right-[15%] top-[51%] h-[2px] bg-white/80 shadow-[0_0_14px_#ff1e38]"
              />
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.35, 0] }}
                transition={{ duration: 0.24 }}
                className="absolute inset-x-0 top-[42%] h-24 bg-[#ff1e38]/15 blur-md"
              />
            </div>
          )}

          {/* Top-left percentage counter */}
          <div className="relative z-10 flex items-center justify-between">
            <div className="font-display text-5xl sm:text-7xl font-extrabold text-white tracking-tight tabular-nums">
              {String(count).padStart(2, '0')}
              <span className="text-[#ff1e38] text-2xl sm:text-3xl ml-1">%</span>
            </div>
            <button
              type="button"
              onClick={handleSkip}
              className="text-[11px] uppercase tracking-[0.2em] text-zinc-500 hover:text-white transition-colors"
            >
              Skip
            </button>
          </div>

          {/* Centered bold tagline with glitch jitter on 100% */}
          <motion.div
            animate={glitching ? { x: [-4, 5, -2, 0], skewX: [-4, 4, 0] } : {}}
            transition={{ duration: 0.24 }}
            className="relative z-10 max-w-4xl mx-auto text-center"
          >
            <p className="text-[11px] uppercase tracking-[0.35em] text-zinc-500 mb-4">
              Guru Nishanth Portfolio
            </p>
            <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-white leading-tight">
              THE <span className="text-[#ff1e38]">CREATOR</span> WHO TURNS IDEAS INTO{' '}
              <span className="text-[#ff1e38]">VISUAL EXPERIENCES</span>
            </h2>
          </motion.div>

          {/* Bottom progress bar */}
          <div className="relative z-10 w-full max-w-md mx-auto">
            <div className="h-[2px] w-full bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#dc2626] to-[#ff1e38] transition-all duration-75"
                style={{ width: `${count}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
