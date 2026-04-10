'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Mail, Sparkles } from 'lucide-react'
import { FaGithub as Github, FaLinkedin as Linkedin } from 'react-icons/fa6'
import { personal } from '@/lib/data'
import { useTheme } from './ThemeProvider'

const stats = [
  { value: '6+', label: 'Years Experience' },
  { value: '40+', label: 'Projects Shipped' },
  { value: '25+', label: 'Happy Clients' },
  { value: '15+', label: 'Apps Published' },
]

const floatingTech = [
  { label: 'React Native', x: '5%', y: '20%', delay: 0 },
  { label: 'TypeScript', x: '80%', y: '15%', delay: 0.5 },
  { label: 'Next.js', x: '88%', y: '60%', delay: 1 },
  { label: 'Firebase', x: '3%', y: '70%', delay: 1.5 },
  { label: 'React.js', x: '70%', y: '82%', delay: 0.8 },
  { label: 'Node.js', x: '15%', y: '85%', delay: 0.3 },
]

export default function Hero() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const canvasRef = useRef<HTMLCanvasElement>(null)

  // Particle canvas effect
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const particles: { x: number; y: number; vx: number; vy: number; r: number; alpha: number }[] = []
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 2 + 0.5,
        alpha: Math.random() * 0.4 + 0.1,
      })
    }

    let animId: number
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach(p => {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(99,102,241,${p.alpha})`
        ctx.fill()
      })
      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 120) {
            ctx.beginPath()
            ctx.strokeStyle = `rgba(99,102,241,${0.06 * (1 - dist / 120)})`
            ctx.lineWidth = 1
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
          }
        }
      }
      animId = requestAnimationFrame(animate)
    }
    animate()

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={isDark ? { background: 'linear-gradient(135deg, #0a0a1a 0%, #0f0f2e 50%, #0a1929 100%)' } : { background: 'linear-gradient(135deg, #f8faff 0%, #eef2ff 50%, #f0f9ff 100%)' }}
    >
      {/* Particle canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />

      {/* Gradient blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl animate-pulse"
        style={{ background: 'radial-gradient(circle, #6366f1, transparent)' }} />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-10 blur-3xl animate-pulse"
        style={{ background: 'radial-gradient(circle, #06b6d4, transparent)', animationDelay: '1s' }} />

      {/* Floating tech badges */}
      {floatingTech.map((t, i) => (
        <motion.div
          key={t.label}
          className={`absolute hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border ${
            isDark ? 'bg-white/5 border-white/10 text-white/50' : 'bg-white/80 border-gray-200 text-gray-500'
          } backdrop-blur-sm select-none`}
          style={{ left: t.x, top: t.y }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
          transition={{
            opacity: { delay: 1 + i * 0.15, duration: 0.4 },
            scale: { delay: 1 + i * 0.15, duration: 0.4 },
            y: { delay: 1 + i * 0.15, duration: 4, repeat: Infinity, ease: 'easeInOut' },
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
          {t.label}
        </motion.div>
      ))}

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 w-full pt-24 pb-16">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-8 border"
            style={isDark
              ? { background: 'rgba(99,102,241,0.1)', borderColor: 'rgba(99,102,241,0.3)', color: '#a5b4fc' }
              : { background: 'rgba(99,102,241,0.05)', borderColor: 'rgba(99,102,241,0.2)', color: '#6366f1' }}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <Sparkles size={12} />
            Open to Opportunities · Full Stack & Mobile App Developer
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-black font-display leading-none mb-6"
          >
            <span className={isDark ? 'text-white' : 'text-gray-900'}>Virendra</span>
            <br />
            <span className="gradient-text">Kumar</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className={`text-lg md:text-2xl font-medium mb-4 ${isDark ? 'text-white/70' : 'text-gray-600'}`}
          >
            Full Stack &amp; Mobile App Developer
          </motion.p>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className={`text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed ${isDark ? 'text-white/50' : 'text-gray-500'}`}
          >
            6+ years building full stack web apps and cross-platform mobile experiences for global clients.
            Specializing in React Native, Next.js, TypeScript, and scalable architecture.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="flex items-center justify-center mb-16"
          >
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary flex items-center gap-2 text-base px-8 py-4"
            >
              <Mail size={18} />
              Hire Me
            </button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className={`inline-grid grid-cols-2 sm:grid-cols-4 gap-px rounded-2xl overflow-hidden border ${
              isDark ? 'border-white/5 bg-white/5' : 'border-gray-200 bg-gray-100'
            }`}
          >
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`px-8 py-5 text-center ${isDark ? 'bg-[#0a0a1a]' : 'bg-white'} ${i > 0 ? (isDark ? 'border-l border-white/5' : 'border-l border-gray-100') : ''}`}
              >
                <p className="text-2xl md:text-3xl font-black font-display gradient-text">{s.value}</p>
                <p className={`text-xs mt-1 ${isDark ? 'text-white/40' : 'text-gray-500'}`}>{s.label}</p>
              </div>
            ))}
          </motion.div>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex items-center justify-center gap-4 mt-10"
          >
            {[
              { href: personal.linkedin, icon: <Linkedin size={18} />, label: 'LinkedIn' },
              { href: personal.github, icon: <Github size={18} />, label: 'GitHub' },
              { href: `mailto:${personal.email}`, icon: <Mail size={18} />, label: 'Email' },
            ].map(s => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-200 hover:-translate-y-1 hover:shadow-lg ${
                  isDark
                    ? 'bg-white/5 border border-white/10 text-white/60 hover:bg-indigo-500/20 hover:border-indigo-500/40 hover:text-indigo-400'
                    : 'bg-white border border-gray-200 text-gray-500 hover:bg-indigo-50 hover:border-indigo-200 hover:text-indigo-600'
                }`}
              >
                {s.icon}
              </a>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className={`text-xs tracking-widest uppercase ${isDark ? 'text-white/30' : 'text-gray-400'}`}>Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <ArrowDown size={16} className={isDark ? 'text-white/30' : 'text-gray-400'} />
        </motion.div>
      </motion.div>
    </section>
  )
}
