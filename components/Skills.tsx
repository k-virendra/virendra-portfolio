'use client'

import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { skills } from '@/lib/data'
import { useTheme } from './ThemeProvider'

export default function Skills() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const [activeCategory, setActiveCategory] = useState(0)
  const [inView, setInView] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true) },
      { threshold: 0.2 }
    )
    if (sectionRef.current) obs.observe(sectionRef.current)
    return () => obs.disconnect()
  }, [])

  const categoryStyle = (i: number) =>
    i === activeCategory
      ? 'bg-gradient-to-r ' + skills[i].color + ' text-white shadow-lg'
      : isDark
      ? 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white border border-white/10'
      : 'bg-white text-gray-500 hover:bg-gray-50 hover:text-gray-800 border border-gray-200'

  return (
    <section
      id="skills"
      ref={sectionRef}
      className={`section-padding relative ${isDark ? 'bg-[#060612]' : 'bg-gray-50'}`}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-indigo-400 text-sm font-semibold tracking-widest uppercase mb-3 block">Skills</span>
          <h2 className={`text-4xl md:text-5xl font-black font-display ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Technical{' '}
            <span className="gradient-text">Expertise</span>
          </h2>
          <p className={`mt-4 max-w-xl mx-auto text-base ${isDark ? 'text-white/50' : 'text-gray-500'}`}>
            A curated set of technologies I use daily to build scalable, performant mobile applications.
          </p>
        </motion.div>

        {/* Category tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {skills.map((cat, i) => (
            <button
              key={cat.category}
              onClick={() => setActiveCategory(i)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${categoryStyle(i)}`}
            >
              <span>{cat.icon}</span>
              {cat.category}
            </button>
          ))}
        </motion.div>

        {/* Skills grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
          {skills[activeCategory].items.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              className={`p-5 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
                isDark ? 'bg-white/3 border-white/8 hover:border-indigo-500/30 hover:bg-white/5' : 'bg-white border-gray-200 hover:border-indigo-300 hover:shadow-md'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className={`text-sm font-semibold ${isDark ? 'text-white/90' : 'text-gray-800'}`}>
                  {skill.name}
                </span>
                <span className="text-xs font-bold gradient-text">{skill.level}%</span>
              </div>
              <div className={`h-1.5 rounded-full overflow-hidden ${isDark ? 'bg-white/5' : 'bg-gray-100'}`}>
                <motion.div
                  className={`h-full rounded-full bg-gradient-to-r ${skills[activeCategory].color}`}
                  initial={{ width: '0%' }}
                  animate={{ width: inView ? `${skill.level}%` : '0%' }}
                  transition={{ duration: 1.2, delay: i * 0.1, ease: [0.4, 0, 0.2, 1] }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* All skills chip cloud */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-16 text-center"
        >
          <p className={`text-sm font-medium mb-6 ${isDark ? 'text-white/40' : 'text-gray-400'}`}>
            All Technologies
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {skills.flatMap(cat => cat.items).map(s => (
              <span
                key={s.name}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all duration-200 hover:border-indigo-400 hover:text-indigo-400 cursor-default ${
                  isDark ? 'bg-white/3 border-white/8 text-white/60' : 'bg-white border-gray-200 text-gray-600'
                }`}
              >
                {s.name}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
