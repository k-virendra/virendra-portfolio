'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, Tag, Star } from 'lucide-react'
import { FaGithub as Github } from 'react-icons/fa6'
import { projects } from '@/lib/data'
import { useTheme } from './ThemeProvider'

export default function Projects() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const [hovered, setHovered] = useState<number | null>(null)

  return (
    <section id="projects" className={`section-padding relative ${isDark ? 'bg-[#060612]' : 'bg-gray-50'}`}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-indigo-400 text-sm font-semibold tracking-widest uppercase mb-3 block">Portfolio</span>
          <h2 className={`text-4xl md:text-5xl font-black font-display ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className={`mt-4 max-w-xl mx-auto text-base ${isDark ? 'text-white/50' : 'text-gray-500'}`}>
            A selection of mobile and web applications I have architected, built, and shipped for real clients.
          </p>
        </motion.div>

        {/* Featured Projects (large) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {projects.filter(p => p.featured).map((project, i) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              onHoverStart={() => setHovered(project.id)}
              onHoverEnd={() => setHovered(null)}
              className={`group relative rounded-3xl overflow-hidden border transition-all duration-500 card-hover ${
                isDark ? 'border-white/8 bg-white/3 hover:border-indigo-500/30' : 'border-gray-200 bg-white hover:border-indigo-200 hover:shadow-xl'
              }`}
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-20`} />
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  onError={e => {
                    (e.target as HTMLImageElement).src = `https://via.placeholder.com/800x400/6366f1/ffffff?text=${encodeURIComponent(project.title)}`
                  }}
                />
                {/* Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t ${isDark ? 'from-[#060612] via-transparent' : 'from-gray-900/80 via-transparent'} to-transparent`} />
                {/* Category badge */}
                <div className="absolute top-4 left-4">
                  <span className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold backdrop-blur-sm border ${
                    isDark ? 'bg-black/40 border-white/20 text-white' : 'bg-white/80 border-white/60 text-gray-800'
                  }`}>
                    <Tag size={10} /> {project.category}
                  </span>
                </div>
                {/* Featured star */}
                <div className="absolute top-4 right-4">
                  <span className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-500/20 border border-amber-500/30 text-amber-400 backdrop-blur-sm">
                    <Star size={10} className="fill-amber-400" /> Featured
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="mb-1">
                  <span className={`text-xs font-medium ${isDark ? 'text-indigo-400' : 'text-indigo-600'}`}>{project.role}</span>
                </div>
                <h3 className={`text-xl font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>{project.title}</h3>
                <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-white/60' : 'text-gray-600'}`}>
                  {project.description}
                </p>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tech.map(t => (
                    <span
                      key={t}
                      className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${
                        isDark ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-300' : 'bg-indigo-50 border-indigo-100 text-indigo-700'
                      }`}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 btn-primary text-xs py-2.5 px-4"
                  >
                    <ExternalLink size={13} /> View Project
                  </a>
                  <a
                    href={`https://github.com/virendrakumar`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-medium border transition-all duration-200 hover:border-indigo-400 hover:text-indigo-400 ${
                      isDark ? 'border-white/15 text-white/60' : 'border-gray-200 text-gray-600'
                    }`}
                  >
                    <Github size={13} /> Source
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Remaining projects (smaller grid) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {projects.filter(p => !p.featured).map((project, i) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`group relative rounded-2xl overflow-hidden border transition-all duration-300 card-hover ${
                isDark ? 'border-white/8 bg-white/3 hover:border-indigo-500/30' : 'border-gray-200 bg-white hover:border-indigo-200 hover:shadow-lg'
              }`}
            >
              {/* Image */}
              <div className="relative h-36 overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-30`} />
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  onError={e => {
                    (e.target as HTMLImageElement).src = `https://via.placeholder.com/600x300/6366f1/ffffff?text=${encodeURIComponent(project.title)}`
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <span className={`absolute top-3 left-3 flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium backdrop-blur-sm border ${
                  isDark ? 'bg-black/30 border-white/15 text-white/80' : 'bg-white/80 border-white/50 text-gray-700'
                }`}>
                  <Tag size={9} /> {project.category}
                </span>
              </div>

              <div className="p-5">
                <p className={`text-xs mb-1.5 ${isDark ? 'text-indigo-400' : 'text-indigo-600'}`}>{project.role}</p>
                <h3 className={`text-base font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>{project.title}</h3>
                <p className={`text-xs leading-relaxed mb-4 line-clamp-2 ${isDark ? 'text-white/55' : 'text-gray-500'}`}>
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tech.slice(0, 3).map(t => (
                    <span key={t} className={`px-2 py-0.5 rounded-md text-xs font-medium border ${
                      isDark ? 'bg-indigo-500/8 border-indigo-500/15 text-indigo-400' : 'bg-indigo-50 border-indigo-100 text-indigo-600'
                    }`}>{t}</span>
                  ))}
                  {project.tech.length > 3 && (
                    <span className={`px-2 py-0.5 rounded-md text-xs font-medium ${isDark ? 'text-white/30' : 'text-gray-400'}`}>
                      +{project.tech.length - 3}
                    </span>
                  )}
                </div>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-1.5 text-xs font-semibold transition-colors hover:text-indigo-400 ${isDark ? 'text-white/50' : 'text-gray-500'}`}
                >
                  <ExternalLink size={12} /> View Project
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
