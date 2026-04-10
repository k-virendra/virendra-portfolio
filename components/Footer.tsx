'use client'

import { motion } from 'framer-motion'
import { Mail, Phone, Heart, ArrowUp } from 'lucide-react'
import { FaGithub as Github, FaLinkedin as Linkedin } from 'react-icons/fa6'
import { personal, navLinks } from '@/lib/data'
import { useTheme } from './ThemeProvider'

export default function Footer() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className={`relative border-t ${isDark ? 'border-white/5 bg-[#060612]' : 'border-gray-200 bg-gray-50'}`}>
      {/* Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-px bg-gradient-to-r from-transparent via-indigo-500 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-10 h-10">
                <div className="absolute inset-0 rounded-xl animated-gradient opacity-80" />
                <div className={`absolute inset-[2px] rounded-xl flex items-center justify-center ${isDark ? 'bg-[#060612]' : 'bg-gray-50'}`}>
                  <span className="text-sm font-black font-display gradient-text">VK</span>
                </div>
              </div>
              <div>
                <p className={`font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{personal.name}</p>
                <p className="text-xs text-indigo-400">{personal.title}</p>
              </div>
            </div>
            <p className={`text-sm leading-relaxed ${isDark ? 'text-white/50' : 'text-gray-500'}`}>
              Building full stack web apps and mobile products for global clients. Available for freelance and full-time opportunities.
            </p>
            {/* Socials */}
            <div className="flex gap-3 mt-6">
              {[
                { href: personal.linkedin, icon: <Linkedin size={16} />, label: 'LinkedIn' },
                { href: personal.github, icon: <Github size={16} />, label: 'GitHub' },
                { href: `mailto:${personal.email}`, icon: <Mail size={16} />, label: 'Email' },
              ].map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 hover:-translate-y-1 ${
                    isDark ? 'bg-white/5 hover:bg-indigo-500/20 text-white/60 hover:text-indigo-400' : 'bg-gray-200 hover:bg-indigo-100 text-gray-600 hover:text-indigo-600'
                  }`}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className={`font-semibold mb-4 text-sm tracking-wider uppercase ${isDark ? 'text-white/40' : 'text-gray-400'}`}>
              Quick Links
            </h3>
            <ul className="space-y-2">
              {navLinks.map(link => (
                <li key={link.href}>
                  <button
                    onClick={() => document.getElementById(link.href.replace('#', ''))?.scrollIntoView({ behavior: 'smooth' })}
                    className={`text-sm transition-colors duration-200 hover:text-indigo-400 ${isDark ? 'text-white/50' : 'text-gray-500'}`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className={`font-semibold mb-4 text-sm tracking-wider uppercase ${isDark ? 'text-white/40' : 'text-gray-400'}`}>
              Get In Touch
            </h3>
            <div className="space-y-3">
              <a
                href={`mailto:${personal.email}`}
                className={`flex items-center gap-3 text-sm transition-colors hover:text-indigo-400 ${isDark ? 'text-white/60' : 'text-gray-600'}`}
              >
                <Mail size={14} className="text-indigo-400 shrink-0" />
                {personal.email}
              </a>
              <a
                href={`tel:${personal.phone}`}
                className={`flex items-center gap-3 text-sm transition-colors hover:text-indigo-400 ${isDark ? 'text-white/60' : 'text-gray-600'}`}
              >
                <Phone size={14} className="text-indigo-400 shrink-0" />
                {personal.phone}
              </a>
            </div>

            {/* Availability badge */}
            <div className={`mt-6 inline-flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium border ${
              isDark ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-emerald-50 border-emerald-200 text-emerald-700'
            }`}>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Available for new projects
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className={`mt-12 pt-6 border-t flex flex-col md:flex-row items-center justify-between gap-4 ${isDark ? 'border-white/5' : 'border-gray-200'}`}>
          <p className={`text-xs flex items-center gap-1 ${isDark ? 'text-white/30' : 'text-gray-400'}`}>
            © {new Date().getFullYear()} {personal.name}. Made with{' '}
            <Heart size={12} className="text-rose-500 fill-rose-500" /> in India
          </p>
          <button
            onClick={scrollTop}
            className={`group flex items-center gap-2 text-xs transition-colors hover:text-indigo-400 ${isDark ? 'text-white/30' : 'text-gray-400'}`}
          >
            Back to top
            <span className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all group-hover:-translate-y-1 ${isDark ? 'bg-white/5' : 'bg-gray-200'}`}>
              <ArrowUp size={12} />
            </span>
          </button>
        </div>
      </div>
    </footer>
  )
}
