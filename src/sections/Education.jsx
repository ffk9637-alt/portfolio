import { motion } from 'framer-motion'
import { GraduationCap, Calendar, MapPin, AlertCircle } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { educationData } from '../data/education'

function EducationCard({ edu, index }) {
  const isPlaceholder = edu.degree.startsWith('[')

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative"
    >
      {/* Timeline dot */}
      <div className="absolute left-0 top-6 w-10 h-10 rounded-xl flex items-center justify-center z-10"
        style={{ background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)', boxShadow: '0 0 20px rgba(59,130,246,0.3)' }}
      >
        <GraduationCap size={18} className="text-white" />
      </div>

      {/* Card */}
      <div
        className="ml-16 glass-card p-6"
        style={{ opacity: isPlaceholder ? 0.75 : 1 }}
      >
        {isPlaceholder && (
          <div className="flex items-center gap-2 text-xs text-amber-400 bg-amber-400/10 border border-amber-400/20 rounded-lg px-3 py-2 mb-4">
            <AlertCircle size={14} />
            <span>Update your education details in <code className="font-mono text-amber-300">src/data/education.js</code></span>
          </div>
        )}

        <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
          <div>
            <h3
              className="text-lg font-bold text-white"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {edu.degree}
            </h3>
            <p className="text-blue-400 font-medium text-sm mt-0.5">{edu.field}</p>
          </div>
          {edu.grade && (
            <span className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-xs text-blue-400 font-medium flex-shrink-0">
              {edu.grade}
            </span>
          )}
        </div>

        <div className="flex flex-wrap gap-4 text-sm text-slate-400">
          <div className="flex items-center gap-1.5">
            <MapPin size={14} className="text-blue-400 flex-shrink-0" />
            <span>{edu.institution}{edu.location ? `, ${edu.location}` : ''}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Calendar size={14} className="text-blue-400 flex-shrink-0" />
            <span>{edu.startYear} – {edu.endYear}</span>
          </div>
        </div>

        {edu.description && !isPlaceholder && (
          <p className="text-slate-400 text-sm mt-4 leading-relaxed">{edu.description}</p>
        )}

        {edu.highlights && edu.highlights.length > 0 && !edu.highlights[0].startsWith('[') && (
          <ul className="mt-4 space-y-1">
            {edu.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2 text-xs text-slate-400">
                <span className="w-1 h-1 rounded-full mt-1.5 flex-shrink-0 bg-blue-400" />
                {h}
              </li>
            ))}
          </ul>
        )}
      </div>
    </motion.div>
  )
}

export default function Education() {
  return (
    <section id="education" className="section-padding" style={{ background: 'var(--bg-primary)' }}>
      <div className="container mx-auto px-6 max-w-7xl">
        <SectionHeading
          badge="My Background"
          title="Education"
          subtitle="My academic journey and qualifications."
        />

        <div className="max-w-3xl mx-auto space-y-6">
          {educationData.map((edu, index) => (
            <EducationCard key={edu.id} edu={edu} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
