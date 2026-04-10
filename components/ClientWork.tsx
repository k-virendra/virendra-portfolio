'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Globe, MapPin } from 'lucide-react'
import { clientWork } from '@/lib/data'
import { useTheme } from './ThemeProvider'

export default function ClientWork() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <section id="client-work" className={`section-padding relative ${isDark ? '' : 'bg-white'}`}>
      {/* Decorative bg */}
      <div className={`absolute inset-0 pointer-events-none ${isDark ? 'bg-gradient-to-br from-indigo-950/10 via-transparent to-violet-950/10' : 'bg-gradient-to-br from-indigo-50/30 to-white'}`} />

      <div className="max-w-7xl mx-auto relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-4"
        >
          <span className="text-indigo-400 text-sm font-semibold tracking-widest uppercase mb-3 block">Freelance & Contract</span>
          <h2 className={`text-4xl md:text-5xl font-black font-display ${isDark ? 'text-white' : 'text-gray-900'}`}>
            International{' '}
            <span className="gradient-text">Client Work</span>
          </h2>
          <p className={`mt-4 max-w-2xl mx-auto text-base ${isDark ? 'text-white/50' : 'text-gray-500'}`}>
            A selection of web projects delivered for clients across the USA, UK, UAE, Canada, Germany, and Singapore — built with React and Next.js.
          </p>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className={`flex flex-wrap justify-center gap-8 my-10 py-6 rounded-2xl border ${
            isDark ? 'bg-white/3 border-white/8' : 'bg-indigo-50/50 border-indigo-100'
          }`}
        >
          {[
            { value: '6', label: 'Countries', icon: '🌍' },
            { value: '25+', label: 'Happy Clients', icon: '🤝' },
            { value: '40+', label: 'Projects Done', icon: '✅' },
            { value: '5★', label: 'Client Rating', icon: '⭐' },
          ].map(stat => (
            <div key={stat.label} className="text-center px-6">
              <p className="text-2xl mb-1">{stat.icon}</p>
              <p className={`text-2xl font-black font-display gradient-text`}>{stat.value}</p>
              <p className={`text-xs mt-1 ${isDark ? 'text-white/40' : 'text-gray-500'}`}>{stat.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {clientWork.map((project, i) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`group rounded-2xl overflow-hidden border transition-all duration-300 card-hover ${
                isDark
                  ? 'border-white/8 bg-white/3 hover:border-indigo-500/30 hover:bg-white/5'
                  : 'border-gray-200 bg-white hover:border-indigo-200 hover:shadow-xl'
              }`}
            >
              {/* Image */}
              <div className="relative h-44 overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-20 group-hover:opacity-30 transition-opacity`} />
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  onError={e => {
                    (e.target as HTMLImageElement).src = `https://via.placeholder.com/600x300/6366f1/ffffff?text=${encodeURIComponent(project.title)}`
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                {/* Client location badge */}
                <div className="absolute bottom-3 left-3 flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg backdrop-blur-sm bg-black/40 border border-white/20">
                  <span className="text-base">{project.flag}</span>
                  <span className="text-white text-xs font-medium">{project.client}</span>
                </div>

                {/* Year */}
                <div className="absolute top-3 right-3 px-2 py-1 rounded-lg backdrop-blur-sm bg-black/40 border border-white/20">
                  <span className="text-white/80 text-xs font-medium">{project.year}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                {/* Category */}
                <span className={`inline-block text-xs font-semibold mb-2 px-2.5 py-1 rounded-lg bg-gradient-to-r ${project.color} bg-clip-text text-transparent border ${
                  isDark ? 'border-white/10' : 'border-gray-100'
                }`}>
                  {project.category}
                </span>

                <h3 className={`text-base font-bold mb-2 group-hover:text-indigo-400 transition-colors ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  {project.title}
                </h3>

                <p className={`text-xs leading-relaxed mb-4 ${isDark ? 'text-white/55' : 'text-gray-500'}`}>
                  {project.description}
                </p>

                {/* Tech */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tech.map(t => (
                    <span
                      key={t}
                      className={`px-2 py-0.5 rounded-md text-xs font-medium border ${
                        isDark ? 'bg-white/5 border-white/10 text-white/60' : 'bg-gray-50 border-gray-200 text-gray-600'
                      }`}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Live URL */}
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-2 text-xs font-semibold transition-all hover:gap-3 ${
                      isDark ? 'text-indigo-400 hover:text-indigo-300' : 'text-indigo-600 hover:text-indigo-800'
                    }`}
                  >
                    <Globe size={12} />
                    {project.liveUrl.replace('https://', '')}
                    <ExternalLink size={10} className="opacity-60" />
                  </a>
                ) : (
                  <span className={`flex items-center gap-2 text-xs font-medium ${isDark ? 'text-white/25' : 'text-gray-300'}`}>
                    <Globe size={12} />
                    Client project (NDA)
                  </span>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className={`text-sm mb-4 ${isDark ? 'text-white/40' : 'text-gray-500'}`}>
            Interested in working together on your next project?
          </p>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary inline-flex items-center gap-2 text-sm"
          >
            <MapPin size={14} />
            Let's Work Together
          </button>
        </motion.div>
      </div>
    </section>
  )
}
