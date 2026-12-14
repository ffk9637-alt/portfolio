import { motion } from 'framer-motion'

export default function SectionHeading({ badge, title, highlight, subtitle, align = 'center' }) {
  const isLeft = align === 'left'
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6 }}
      className={`${isLeft ? 'text-left mb-10' : 'text-center mb-16'} relative`}
    >
      {badge && (
        <span className="inline-flex items-center gap-2 text-[11px] font-semibold text-red-400 uppercase tracking-[0.22em] mb-3 px-4 py-1.5 bg-red-500/10 border border-red-500/25 rounded-full">
          {badge}
        </span>
      )}
      <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white uppercase tracking-tight mb-4">
        {title}
        {highlight && (
          <>
            {' '}
            <span>{highlight}</span>
          </>
        )}
        <span className="text-[#ff1e38]">.</span>
      </h2>
      {subtitle && (
        <p className={`text-zinc-400 text-sm sm:text-base leading-relaxed ${isLeft ? 'max-w-xl' : 'max-w-2xl mx-auto'}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
