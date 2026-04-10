'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Briefcase, Calendar, MapPin, ChevronDown, CheckCircle } from 'lucide-react'
import { experience } from '@/lib/data'
import { useTheme } from './ThemeProvider'

export default function Experience() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const [expanded, setExpanded] = useState<number>(1)

  return (
    <section id="experience" className={`section-padding relative ${isDark ? '' : 'bg-white'}`}>
      {/* Background */}
      <div className={`absolute inset-0 pointer-events-none ${isDark ? 'bg-gradient-to-b from-[#060612] via-transparent to-[#060612]' : ''}`} />

      <div className="max-w-5xl mx-auto relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-indigo-400 text-sm font-semibold tracking-widest uppercase mb-3 block">Career</span>
          <h2 className={`text-4xl md:text-5xl font-black font-display ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className={`mt-4 max-w-xl mx-auto text-base ${isDark ? 'text-white/50' : 'text-gray-500'}`}>
            6+ years of progressive experience across startups, agencies, and enterprise organizations.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className={`absolute left-6 md:left-8 top-0 bottom-0 w-px ${isDark ? 'bg-gradient-to-b from-indigo-500/50 via-violet-500/30 to-transparent' : 'bg-gradient-to-b from-indigo-400/60 via-violet-300/30 to-transparent'}`} />

          <div className="space-y-4">
            {experience.map((exp, i) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative pl-16 md:pl-20"
              >
                {/* Timeline dot */}
                <div className={`absolute left-4 md:left-5 top-5 w-4 h-4 rounded-full border-2 transition-all duration-300 ${
                  expanded === exp.id
                    ? 'border-indigo-500 bg-indigo-500 shadow-lg shadow-indigo-500/50'
                    : exp.current
                    ? 'border-emerald-500 bg-emerald-500'
                    : isDark ? 'border-white/20 bg-[#0a0a1a]' : 'border-gray-300 bg-white'
                }`} />
                {/* Connector */}
                {i < experience.length - 1 && (
                  <div className={`absolute left-[1.65rem] md:left-[2.15rem] top-8 w-0.5 h-4 ${isDark ? 'bg-white/5' : 'bg-gray-100'}`} />
                )}

                {/* Card */}
                <div
                  className={`rounded-2xl border overflow-hidden transition-all duration-300 cursor-pointer ${
                    expanded === exp.id
                      ? isDark
                        ? 'border-indigo-500/30 bg-white/3'
                        : 'border-indigo-200 bg-indigo-50/50 shadow-md'
                      : isDark
                      ? 'border-white/8 bg-white/2 hover:border-white/15 hover:bg-white/4'
                      : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
                  }`}
                  onClick={() => setExpanded(expanded === exp.id ? -1 : exp.id)}
                >
                  {/* Header */}
                  <div className="p-5 md:p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-4">
                        {/* Icon */}
                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${exp.color} flex items-center justify-center shrink-0`}>
                          <Briefcase size={16} className="text-white" />
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <h3 className={`text-base font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                              {exp.role}
                            </h3>
                            {exp.current && (
                              <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/20">
                                Current
                              </span>
                            )}
                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                              isDark ? 'bg-white/5 text-white/50' : 'bg-gray-100 text-gray-500'
                            }`}>
                              {exp.type}
                            </span>
                          </div>
                          <p className={`text-sm font-semibold ${isDark ? 'text-indigo-300' : 'text-indigo-600'}`}>
                            {exp.company}
                          </p>
                          <div className={`flex flex-wrap gap-4 mt-2 text-xs ${isDark ? 'text-white/40' : 'text-gray-500'}`}>
                            <span className="flex items-center gap-1.5">
                              <Calendar size={11} /> {exp.duration}
                            </span>
                            <span className="flex items-center gap-1.5">
                              <MapPin size={11} /> {exp.location}
                            </span>
                          </div>
                        </div>
                      </div>
                      <motion.div
                        animate={{ rotate: expanded === exp.id ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                        className={`shrink-0 mt-1 ${isDark ? 'text-white/30' : 'text-gray-400'}`}
                      >
                        <ChevronDown size={18} />
                      </motion.div>
                    </div>
                  </div>

                  {/* Expanded content */}
                  <AnimatePresence>
                    {expanded === exp.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className={`px-5 md:px-6 pb-6 border-t ${isDark ? 'border-white/5' : 'border-gray-100'}`}>
                          <ul className="space-y-3 pt-5">
                            {exp.highlights.map((h, j) => (
                              <motion.li
                                key={j}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: j * 0.05 }}
                                className={`flex items-start gap-3 text-sm ${isDark ? 'text-white/65' : 'text-gray-600'}`}
                              >
                                <CheckCircle size={15} className="text-indigo-400 shrink-0 mt-0.5" />
                                {h}
                              </motion.li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
