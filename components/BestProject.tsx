'use client'

import { motion } from 'framer-motion'
import { ExternalLink, CheckCircle, Trophy, Globe, MapPin, Calendar } from 'lucide-react'
import { useTheme } from './ThemeProvider'

const project = {
  name: 'Elite Rentals',
  tagline: 'Furniture & Appliance Rental Platform',
  description:
    'A full-featured rental marketplace for Gurgaon, India — enabling customers to rent premium furniture and appliances on flexible monthly plans starting at ₹999/month. Built from scratch with Next.js, React, and Tailwind CSS with an SEO-first architecture and structured data markup.',
  url: 'https://eliterentals.in',
  displayUrl: 'eliterentals.in',
  image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&q=80',
  tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Schema.org SEO'],
  highlights: [
    'Furniture & appliance rentals with flexible 3–36 month plans',
    'Plans starting at ₹999/month with 100% refundable security deposit',
    'Free delivery, installation & ongoing maintenance coverage',
    'Curated combo packages for homes and offices',
    'SEO-optimised with Schema.org structured data for local search',
    'Mobile-first responsive design with interactive FAQ & testimonials',
  ],
  category: 'Rental Marketplace',
  location: 'Gurgaon, India',
  year: '2024',
}

export default function BestProject() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <section
      id="best-project"
      className={`section-padding relative overflow-hidden ${isDark ? 'bg-[#060612]' : 'bg-gray-50'}`}
    >
      {/* Background glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-5 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, #f59e0b, transparent)' }}
      />

      <div className="max-w-7xl mx-auto relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-amber-400 text-sm font-semibold tracking-widest uppercase mb-3 block">
            Showcase
          </span>
          <h2
            className={`text-4xl md:text-5xl font-black font-display ${isDark ? 'text-white' : 'text-gray-900'}`}
          >
            Best{' '}
            <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400 bg-clip-text text-transparent">
              Delivered
            </span>{' '}
            Project
          </h2>
          <p className={`mt-4 max-w-xl mx-auto text-base ${isDark ? 'text-white/50' : 'text-gray-500'}`}>
            A live production project showcasing end-to-end delivery — from design to deployment.
          </p>
        </motion.div>

        {/* Main showcase card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className={`rounded-3xl overflow-hidden border ${
            isDark
              ? 'border-amber-500/20 bg-white/3'
              : 'border-amber-200 bg-white shadow-2xl shadow-amber-100'
          }`}
        >
          {/* Trophy banner */}
          <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 px-6 py-3 flex items-center gap-3">
            <Trophy size={18} className="text-white" />
            <span className="text-white text-sm font-bold tracking-wide">Best Delivered Project</span>
            <span className="ml-auto text-white/80 text-xs font-medium">{project.year}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Image side */}
            <div className="relative h-72 lg:h-auto overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/20 to-orange-500/10 z-10" />
              <img
                src={project.image}
                alt={project.name}
                className="w-full h-full object-cover"
                onError={e => {
                  ;(e.target as HTMLImageElement).src = `https://via.placeholder.com/800x600/f59e0b/ffffff?text=Elite+Rentals`
                }}
              />
              {/* Overlay badges */}
              <div className="absolute bottom-4 left-4 z-20 flex flex-wrap gap-2">
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full backdrop-blur-sm bg-black/50 border border-white/20">
                  <MapPin size={11} className="text-amber-400" />
                  <span className="text-white text-xs font-medium">{project.location}</span>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full backdrop-blur-sm bg-black/50 border border-white/20">
                  <Calendar size={11} className="text-amber-400" />
                  <span className="text-white text-xs font-medium">{project.year}</span>
                </div>
              </div>
            </div>

            {/* Content side */}
            <div className="p-8 lg:p-10 flex flex-col justify-between">
              <div>
                {/* Category + title */}
                <span
                  className={`inline-block text-xs font-semibold px-3 py-1 rounded-full mb-4 ${
                    isDark
                      ? 'bg-amber-500/10 border border-amber-500/20 text-amber-400'
                      : 'bg-amber-50 border border-amber-200 text-amber-700'
                  }`}
                >
                  {project.category}
                </span>

                <h3
                  className={`text-3xl font-black font-display mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}
                >
                  {project.name}
                </h3>
                <p
                  className={`text-sm font-semibold mb-4 ${isDark ? 'text-amber-400' : 'text-amber-600'}`}
                >
                  {project.tagline}
                </p>
                <p
                  className={`text-sm leading-relaxed mb-6 ${isDark ? 'text-white/60' : 'text-gray-600'}`}
                >
                  {project.description}
                </p>

                {/* Highlights */}
                <ul className="space-y-2.5 mb-6">
                  {project.highlights.map((h, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.07 }}
                      className="flex items-start gap-2.5"
                    >
                      <CheckCircle
                        size={15}
                        className="text-amber-400 shrink-0 mt-0.5"
                      />
                      <span className={`text-xs leading-relaxed ${isDark ? 'text-white/65' : 'text-gray-600'}`}>
                        {h}
                      </span>
                    </motion.li>
                  ))}
                </ul>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map(t => (
                    <span
                      key={t}
                      className={`px-3 py-1 rounded-lg text-xs font-medium border ${
                        isDark
                          ? 'bg-amber-500/10 border-amber-500/20 text-amber-300'
                          : 'bg-amber-50 border-amber-200 text-amber-700'
                      }`}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl text-sm font-bold text-white bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-amber-500/25 w-fit"
              >
                <Globe size={16} />
                Visit {project.displayUrl}
                <ExternalLink size={13} className="opacity-80" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
