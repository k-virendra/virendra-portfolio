'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send, CheckCircle, Loader } from 'lucide-react'
import { FaLinkedin as Linkedin, FaGithub as Github } from 'react-icons/fa6'
import { personal } from '@/lib/data'
import { useTheme } from './ThemeProvider'

const contactInfo = [
  {
    icon: <Mail size={20} />,
    label: 'Email',
    value: personal.email,
    href: `mailto:${personal.email}`,
    color: 'from-violet-500 to-indigo-500',
  },
  {
    icon: <Phone size={20} />,
    label: 'Phone',
    value: personal.phone,
    href: `tel:${personal.phone}`,
    color: 'from-cyan-500 to-blue-500',
  },
  {
    icon: <Linkedin size={20} />,
    label: 'LinkedIn',
    value: 'linkedin.com/in/virendev',
    href: personal.linkedin,
    color: 'from-blue-500 to-indigo-600',
  },
  {
    icon: <MapPin size={20} />,
    label: 'Location',
    value: personal.location,
    href: 'https://maps.google.com/?q=Gurugram',
    color: 'from-rose-500 to-pink-500',
  },
]

type FormState = 'idle' | 'sending' | 'sent' | 'error'

export default function Contact() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const [formState, setFormState] = useState<FormState>('idle')
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormState('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Send failed')
      setFormState('sent')
      setForm({ name: '', email: '', subject: '', message: '' })
      setTimeout(() => setFormState('idle'), 4000)
    } catch {
      setFormState('error')
      setTimeout(() => setFormState('idle'), 4000)
    }
  }

  const inputClass = `w-full px-4 py-3.5 rounded-xl border text-sm outline-none transition-all duration-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 ${
    isDark
      ? 'bg-white/5 border-white/10 text-white placeholder-white/30'
      : 'bg-white border-gray-200 text-gray-900 placeholder-gray-400 focus:bg-white'
  }`

  return (
    <section id="contact" className={`section-padding relative ${isDark ? 'bg-[#060612]' : 'bg-gray-50'}`}>
      {/* Decorative glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, #6366f1, transparent)' }} />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-indigo-400 text-sm font-semibold tracking-widest uppercase mb-3 block">Contact</span>
          <h2 className={`text-4xl md:text-5xl font-black font-display ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Let's Build{' '}
            <span className="gradient-text">Something</span>{' '}
            <span className={isDark ? 'text-white' : 'text-gray-900'}>Great</span>
          </h2>
          <p className={`mt-4 max-w-xl mx-auto text-base ${isDark ? 'text-white/50' : 'text-gray-500'}`}>
            Have a project in mind or want to hire a senior React Native engineer? I'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-4"
          >
            <div className={`p-6 rounded-2xl border ${isDark ? 'bg-white/3 border-white/8' : 'bg-white border-gray-200'}`}>
              <h3 className={`text-lg font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>Get in touch</h3>
              <p className={`text-sm leading-relaxed mb-6 ${isDark ? 'text-white/50' : 'text-gray-500'}`}>
                Available for freelance projects, contract work, and full-time roles. Response time: &lt; 24 hours.
              </p>

              <div className="space-y-3">
                {contactInfo.map((info, i) => (
                  <motion.a
                    key={info.label}
                    href={info.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className={`flex items-center gap-4 p-3.5 rounded-xl border transition-all duration-200 hover:-translate-y-0.5 ${
                      isDark
                        ? 'border-white/5 hover:border-indigo-500/30 hover:bg-white/5'
                        : 'border-gray-100 hover:border-indigo-200 hover:bg-indigo-50/50'
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${info.color} flex items-center justify-center text-white shrink-0`}>
                      {info.icon}
                    </div>
                    <div className="min-w-0">
                      <p className={`text-xs font-medium mb-0.5 ${isDark ? 'text-white/40' : 'text-gray-400'}`}>{info.label}</p>
                      <p className={`text-sm font-semibold truncate ${isDark ? 'text-white/80' : 'text-gray-700'}`}>{info.value}</p>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Availability card */}
            <div className={`p-5 rounded-2xl border ${isDark ? 'bg-emerald-500/5 border-emerald-500/20' : 'bg-emerald-50 border-emerald-200'}`}>
              <div className="flex items-center gap-3 mb-2">
                <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
                <span className={`text-sm font-semibold ${isDark ? 'text-emerald-400' : 'text-emerald-700'}`}>
                  Available for Work
                </span>
              </div>
              <p className={`text-xs ${isDark ? 'text-emerald-400/60' : 'text-emerald-600'}`}>
                Accepting freelance and contract projects. Also open to full-time Senior React Native roles.
              </p>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <div className={`p-6 md:p-8 rounded-2xl border ${isDark ? 'bg-white/3 border-white/8' : 'bg-white border-gray-200 shadow-sm'}`}>
              {formState === 'sent' ? (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center mb-4">
                    <CheckCircle size={32} className="text-emerald-400" />
                  </div>
                  <h3 className={`text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>Message Sent!</h3>
                  <p className={`text-sm ${isDark ? 'text-white/50' : 'text-gray-500'}`}>
                    Thank you for reaching out. I'll get back to you within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={`block text-xs font-medium mb-1.5 ${isDark ? 'text-white/50' : 'text-gray-500'}`}>
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                        placeholder="John Smith"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={`block text-xs font-medium mb-1.5 ${isDark ? 'text-white/50' : 'text-gray-500'}`}>
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                        placeholder="john@company.com"
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <div>
                    <label className={`block text-xs font-medium mb-1.5 ${isDark ? 'text-white/50' : 'text-gray-500'}`}>
                      Subject *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.subject}
                      onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                      placeholder="React Native Project — Let's Talk"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={`block text-xs font-medium mb-1.5 ${isDark ? 'text-white/50' : 'text-gray-500'}`}>
                      Message *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                      placeholder="Tell me about your project, timeline, and budget..."
                      className={`${inputClass} resize-none`}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={formState === 'sending'}
                    className="w-full btn-primary flex items-center justify-center gap-2 py-4 text-sm disabled:opacity-70"
                  >
                    {formState === 'sending' ? (
                      <>
                        <Loader size={16} className="animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        Send Message
                      </>
                    )}
                  </button>
                  {formState === 'error' && (
                    <p className="text-rose-400 text-sm text-center mt-2">
                      Something went wrong. Please try again or email me directly.
                    </p>
                  )}
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
