import { experienceData, certificationsData } from '../data/education'

// This section is conditionally rendered — only shown if data exists.
export default function Experience() {
  const hasExperience = experienceData.length > 0
  const hasCertifications = certificationsData.length > 0

  if (!hasExperience && !hasCertifications) {
    return null // Section is hidden when no data is configured
  }

  return (
    <section id="experience" className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container mx-auto px-6 max-w-7xl">
        <p className="text-center text-slate-400">Experience & certifications go here when configured.</p>
      </div>
    </section>
  )
}
