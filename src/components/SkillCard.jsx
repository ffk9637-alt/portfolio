import { motion } from 'framer-motion'

export default function SkillCard({ category, skills, color, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass-card p-6"
      style={{ borderTop: `2px solid ${color}` }}
    >
      {/* Category Header */}
      <h3
        className="text-base font-bold mb-5 pb-3"
        style={{
          color,
          borderBottom: `1px solid ${color}20`,
          fontFamily: "'Space Grotesk', sans-serif",
        }}
      >
        {category}
      </h3>

      {/* Skills Grid */}
      <div className="flex flex-wrap gap-3">
        {skills.map((skill, i) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
            whileHover={{ scale: 1.08, y: -2 }}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all cursor-default"
            style={{
              background: `${color}10`,
              border: `1px solid ${color}20`,
              color: '#cbd5e1',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = `${color}20`
              e.currentTarget.style.borderColor = `${color}50`
              e.currentTarget.style.color = color
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = `${color}10`
              e.currentTarget.style.borderColor = `${color}20`
              e.currentTarget.style.color = '#cbd5e1'
            }}
          >
            {skill.logo ? (
              <img src={skill.logo} alt={skill.name} width="20" height="20" className="w-5 h-5 object-contain" loading="lazy" />
            ) : (
              <span className="text-base" role="img" aria-label={skill.name}>{skill.icon}</span>
            )}
            <span>{skill.name}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
