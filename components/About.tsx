'use client'

import { motion } from 'framer-motion'
import { MapPin, Mail, Phone, Code2, Briefcase, GraduationCap, Zap } from 'lucide-react'
import { FaLinkedin as Linkedin } from 'react-icons/fa6'
import { personal, education } from '@/lib/data'
import { useTheme } from './ThemeProvider'

const highlights = [
  { icon: <Code2 size={20} />, label: 'Tech Stack', value: 'React Native · Next.js · TypeScript' },
  { icon: <Briefcase size={20} />, label: 'Experience', value: '6+ Years Full Stack & Mobile' },
  { icon: <GraduationCap size={20} />, label: 'Education', value: 'B.Tech, BKBIET (2018)' },
  { icon: <Zap size={20} />, label: 'Speciality', value: 'Web & Cross-Platform App Development' },
]

export default function About() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const card = isDark
    ? 'bg-white/3 border-white/8 hover:border-indigo-500/30'
    : 'bg-white border-gray-200 hover:border-indigo-300'

  return (
    <section id="about" className={`section-padding relative overflow-hidden ${isDark ? '' : 'bg-white'}`}>
      {/* Background accent */}
      <div className={`absolute inset-0 pointer-events-none ${isDark ? 'bg-gradient-to-br from-indigo-950/20 via-transparent to-cyan-950/20' : 'bg-gradient-to-br from-indigo-50/50 via-white to-cyan-50/30'}`} />

      <div className="max-w-7xl mx-auto relative">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-indigo-400 text-sm font-semibold tracking-widest uppercase mb-3 block">About Me</span>
          <h2 className={`text-4xl md:text-5xl font-black font-display ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Crafting Digital{' '}
            <span className="gradient-text">Excellence</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Visual */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            {/* Profile card */}
            <div className={`relative rounded-3xl p-8 border ${isDark ? 'bg-gradient-to-br from-indigo-950/40 to-violet-950/40 border-white/10' : 'bg-gradient-to-br from-indigo-50 to-violet-50 border-indigo-100'}`}>
              {/* Avatar placeholder */}
              <div className="relative mx-auto w-28 h-28 mb-6">
                <div className="absolute inset-0 rounded-2xl animated-gradient opacity-70 animate-pulse-glow" />
                <div className={`absolute inset-[3px] rounded-2xl ${isDark ? 'bg-[#1a1a3e]' : 'bg-indigo-50'} flex items-center justify-center`}>
                  <span className="text-5xl font-black font-display gradient-text">VK</span>
                </div>
              </div>

              <div className="text-center mb-8">
                <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{personal.name}</h3>
                <p className="text-indigo-400 text-sm mt-1">{personal.title}</p>
              </div>

              {/* Contact info */}
              <div className="space-y-3">
                {[
                  { icon: <MapPin size={14} />, text: personal.location },
                  { icon: <Mail size={14} />, text: personal.email, href: `mailto:${personal.email}` },
                  { icon: <Phone size={14} />, text: personal.phone, href: `tel:${personal.phone}` },
                  { icon: <Linkedin size={14} />, text: 'linkedin.com/in/virendev', href: personal.linkedin },
                ].map((item, i) => (
                  <div key={i} className={`flex items-center gap-3 text-sm ${isDark ? 'text-white/60' : 'text-gray-600'}`}>
                    <span className="text-indigo-400 shrink-0">{item.icon}</span>
                    {item.href ? (
                      <a href={item.href} target="_blank" rel="noopener noreferrer" className="hover:text-indigo-400 transition-colors truncate">
                        {item.text}
                      </a>
                    ) : (
                      <span className="truncate">{item.text}</span>
                    )}
                  </div>
                ))}
              </div>

              {/* Availability */}
              <div className={`mt-6 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium ${isDark ? 'bg-emerald-500/10 text-emerald-400' : 'bg-emerald-50 text-emerald-700'}`}>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Available for new projects
              </div>
            </div>

            {/* Floating stat cards */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className={`absolute -bottom-6 -right-6 p-4 rounded-2xl border shadow-xl ${isDark ? 'bg-[#0f0f23] border-white/10' : 'bg-white border-gray-200'}`}
            >
              <p className="text-2xl font-black font-display gradient-text">6+</p>
              <p className={`text-xs mt-0.5 ${isDark ? 'text-white/50' : 'text-gray-500'}`}>Years Experience</p>
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              className={`absolute -top-6 -right-4 p-4 rounded-2xl border shadow-xl ${isDark ? 'bg-[#0f0f23] border-white/10' : 'bg-white border-gray-200'}`}
            >
              <p className="text-2xl font-black font-display gradient-text">15+</p>
              <p className={`text-xs mt-0.5 ${isDark ? 'text-white/50' : 'text-gray-500'}`}>Apps Shipped</p>
            </motion.div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3 className={`text-2xl md:text-3xl font-bold mb-6 leading-snug ${isDark ? 'text-white' : 'text-gray-900'}`}>
              A passionate developer who turns ideas into{' '}
              <span className="gradient-text">full stack digital products</span>
            </h3>

            <p className={`text-base leading-relaxed mb-6 ${isDark ? 'text-white/60' : 'text-gray-600'}`}>
              {personal.summary}
            </p>

            <p className={`text-base leading-relaxed mb-8 ${isDark ? 'text-white/60' : 'text-gray-600'}`}>
              Throughout my career, I have partnered with startups, enterprises, and international clients to architect, build, and ship both mobile apps and web platforms that deliver real business value. I am equally comfortable leading React Native development and building full stack web products with Next.js.
            </p>

            {/* Highlight cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {highlights.map((h, i) => (
                <motion.div
                  key={h.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 + 0.3 }}
                  className={`flex items-start gap-3 p-4 rounded-xl border transition-all duration-300 ${card}`}
                >
                  <span className="text-indigo-400 mt-0.5 shrink-0">{h.icon}</span>
                  <div>
                    <p className={`text-xs font-medium mb-0.5 ${isDark ? 'text-white/40' : 'text-gray-400'}`}>{h.label}</p>
                    <p className={`text-sm font-semibold ${isDark ? 'text-white/80' : 'text-gray-800'}`}>{h.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
