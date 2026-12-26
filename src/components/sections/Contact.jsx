import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../../hooks/useInView'
import { FiMail, FiInstagram, FiCheckCircle, FiAlertCircle, FiX, FiBookmark } from 'react-icons/fi'

const SAVED_FRAMES_KEY = 'rj-saved-frames'

function readSavedFrames() {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(SAVED_FRAMES_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function trackEvent(name, props = {}) {
  if (typeof window === 'undefined') return
  window.plausible?.(name, { props })
  window.gtag?.('event', name, props)
}

export default function Contact() {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [honeypot, setHoneypot] = useState('')
  const [savedFrames, setSavedFrames] = useState(() => readSavedFrames())

  const [status, setStatus] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    const syncFrames = () => setSavedFrames(readSavedFrames())
    window.addEventListener('rj-saved-frames-updated', syncFrames)
    window.addEventListener('storage', syncFrames)
    return () => {
      window.removeEventListener('rj-saved-frames-updated', syncFrames)
      window.removeEventListener('storage', syncFrames)
    }
  }, [])

  const removeSavedFrame = (src) => {
    const next = savedFrames.filter((item) => item.src !== src)
    setSavedFrames(next)
    try {
      window.localStorage.setItem(SAVED_FRAMES_KEY, JSON.stringify(next))
    } catch {
      // Ignore storage quota or access errors
    }
    window.dispatchEvent(new CustomEvent('rj-saved-frames-updated'))
    trackEvent('saved_frame_toggle', { action: 'remove' })
  }

  const attachSavedFramesToMessage = () => {
    if (savedFrames.length === 0) return
    const listText = savedFrames
      .map((item, idx) => `${idx + 1}. ${item.category} — ${item.src.split('/').pop()}`)
      .join('\n')
    setFormData((prev) => {
      const header = 'Referenced Saved Frames:'
      if (prev.message.includes(header)) return prev
      const prefix = prev.message.trim() ? `${prev.message.trim()}\n\n` : ''
      return { ...prev, message: `${prefix}${header}\n${listText}` }
    })
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (honeypot.trim()) return

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus({ type: 'error', message: 'Please complete all required fields.' })
      return
    }

    setIsSubmitting(true)
    setStatus(null)

    const endpoint = import.meta.env.VITE_CONTACT_FORM_ENDPOINT

    if (!endpoint) {
      setStatus({
        type: 'error',
        message: 'Contact form endpoint is not configured. Please contact me directly via email or Instagram.',
      })
      trackEvent('contact_submit', { status: 'error', reason: 'unconfigured' })
      setIsSubmitting(false)
      return
    }

    const payload = {
      ...formData,
      ...(savedFrames.length > 0
        ? {
            savedFrames: savedFrames.map(
              (item) => `${item.category}: ${item.src.split('/').pop()}`
            ),
          }
        : {}),
    }

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      })

      if (response.ok) {
        setStatus({
          type: 'success',
          message: 'Thank you! Your message has been sent successfully.',
        })
        trackEvent('contact_submit', { status: 'success' })
        setFormData({ name: '', email: '', subject: '', message: '' })
      } else {
        setStatus({
          type: 'error',
          message: 'Failed to send message. Please try again or reach out directly.',
        })
        trackEvent('contact_submit', { status: 'error', reason: 'http' })
      }
    } catch {
      setStatus({
        type: 'error',
        message: 'A network error occurred. Please try again or contact me directly.',
      })
      trackEvent('contact_submit', { status: 'error', reason: 'network' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section
      id="contact"
      ref={ref}
      className="relative py-14 sm:py-20 w-full md:w-[90%] lg:w-[80%] mx-auto px-4 sm:px-6 md:px-0 overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[350px] bg-[radial-gradient(circle,rgba(212,175,55,0.07)_0%,transparent_70%)] rounded-full pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-x-16 items-start">
      {/* ── Section Header (Screen 5: Let's Connect) ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="lg:col-span-5 text-left mb-8 sm:mb-10 lg:mb-8"
      >
        <span className="text-gold text-xs sm:text-sm tracking-[0.28em] font-semibold uppercase block mb-2">
          Get in Touch
        </span>
        <h2 className="font-playfair text-4xl sm:text-5xl md:text-6xl font-bold text-theme-text tracking-tight">
          Let's Connect
        </h2>
        <p className="text-sm sm:text-base text-theme-text-sec max-w-xl mt-3 font-light leading-relaxed">
          Have a story to capture?
          <br />
          Let's create something amazing together.
        </p>
      </motion.div>

      {/* ── Contact Form ── */}
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.15 }}
        className="lg:col-span-7 lg:row-span-2 lg:col-start-6 lg:row-start-1 space-y-3.5 sm:space-y-4"
      >
        {status && (
          <div
            role={status.type === 'success' ? 'status' : 'alert'}
            className={`p-4 rounded-xl flex items-center gap-2.5 text-xs sm:text-sm ${
              status.type === 'success'
                ? 'bg-emerald-500/15 border border-emerald-500/30 text-emerald-500'
                : 'bg-red-500/15 border border-red-500/30 text-red-500'
            }`}
          >
            {status.type === 'success' ? (
              <FiCheckCircle className="flex-shrink-0 text-base" />
            ) : (
              <FiAlertCircle className="flex-shrink-0 text-base" />
            )}
            <span>{status.message}</span>
          </div>
        )}

        <input
          type="text"
          name="_gotcha"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />

        <div>
          <label htmlFor="contact-name" className="block text-xs font-semibold text-theme-text uppercase tracking-wider mb-1.5">
            Your Name
          </label>
          <input
            id="contact-name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your Name"
            required
            className="w-full px-4 py-3 rounded-xl bg-theme-card border border-theme-border hover:border-gold/40 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold text-base sm:text-sm text-theme-text placeholder:text-theme-text-sec/60 transition-all"
          />
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-xs font-semibold text-theme-text uppercase tracking-wider mb-1.5">
            Your Email
          </label>
          <input
            id="contact-email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Your Email"
            required
            className="w-full px-4 py-3 rounded-xl bg-theme-card border border-theme-border hover:border-gold/40 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold text-base sm:text-sm text-theme-text placeholder:text-theme-text-sec/60 transition-all"
          />
        </div>

        <div>
          <label htmlFor="contact-subject" className="block text-xs font-semibold text-theme-text uppercase tracking-wider mb-1.5">
            Subject
          </label>
          <input
            id="contact-subject"
            type="text"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            placeholder="Subject"
            className="w-full px-4 py-3 rounded-xl bg-theme-card border border-theme-border hover:border-gold/40 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold text-base sm:text-sm text-theme-text placeholder:text-theme-text-sec/60 transition-all"
          />
        </div>

        <div>
          <label htmlFor="contact-message" className="block text-xs font-semibold text-theme-text uppercase tracking-wider mb-1.5">
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            value={formData.message}
            onChange={handleChange}
            placeholder="Message"
            required
            className="w-full px-4 py-3 rounded-xl bg-theme-card border border-theme-border hover:border-gold/40 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold text-base sm:text-sm text-theme-text placeholder:text-theme-text-sec/60 transition-all resize-none"
          />
        </div>

        {savedFrames.length > 0 && (
          <div className="p-3.5 rounded-xl bg-theme-card border border-theme-border space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-gold">
                <FiBookmark className="w-3.5 h-3.5" />
                Saved Frames ({savedFrames.length})
              </span>
              <button
                type="button"
                onClick={attachSavedFramesToMessage}
                aria-label="Attach saved frames list to message"
                className="text-[11px] font-semibold text-theme-text hover:text-gold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded px-1"
              >
                Attach to message
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {savedFrames.map((item) => (
                <span
                  key={item.src}
                  className="inline-flex items-center gap-1.5 pl-2.5 pr-1 py-1 rounded-full bg-theme-bg border border-theme-border text-[11px] text-theme-text"
                >
                  <span className="max-w-[160px] truncate">
                    {item.category} · {item.src.split('/').pop()}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeSavedFrame(item.src)}
                    aria-label={`Remove saved frame ${item.src.split('/').pop()}`}
                    className="p-0.5 rounded-full text-theme-text-sec hover:text-gold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    <FiX className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Send Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-4 rounded-full font-bold text-xs sm:text-sm tracking-widest uppercase bg-gradient-to-r from-[#e8c547] via-[#dfb93c] to-[#d4af37] text-black shadow-lg shadow-gold/25 hover:shadow-gold/45 hover:scale-[1.01] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
        >
          <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
          <span className="font-sans font-bold">→</span>
        </button>
      </motion.form>

      {/* ── Direct Reach Cards (Screen 5) ── */}
      <div className="lg:col-span-5 lg:col-start-1 lg:row-start-2 mt-12 sm:mt-14 lg:mt-4">
        <div className="mb-5">
          <span className="text-[10px] sm:text-xs tracking-[0.25em] uppercase font-semibold text-theme-text-sec whitespace-nowrap">
            Or Reach Me Directly
          </span>
        </div>

        {/* 2 Contact Items (Borderless & Open) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 sm:gap-6 lg:gap-4">
          {/* Email Item */}
          <a
            href="mailto:rjcaptures.photography@gmail.com"
            className="flex items-center gap-3.5 py-3 px-0 hover:px-2 rounded-xl border-b border-theme-border hover:border-gold/50 bg-transparent hover:bg-theme-card/60 transition-all duration-300 group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center text-gold group-hover:scale-110 transition-transform flex-shrink-0">
              <FiMail className="w-4 h-4" />
            </div>
            <div className="text-left min-w-0">
              <span className="text-[10px] tracking-wider uppercase text-theme-text-sec block font-medium">
                Email Me
              </span>
              <span className="text-xs sm:text-sm font-semibold text-theme-text group-hover:text-gold transition-colors truncate block">
                rjcaptures.photography@gmail.com
              </span>
            </div>
          </a>

          {/* Instagram Item */}
          <a
            href="https://instagram.com/rj.captures_"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3.5 py-3 px-0 hover:px-2 rounded-xl border-b border-theme-border hover:border-gold/50 bg-transparent hover:bg-theme-card/60 transition-all duration-300 group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center text-gold group-hover:scale-110 transition-transform flex-shrink-0">
              <FiInstagram className="w-4 h-4" />
            </div>
            <div className="text-left min-w-0">
              <span className="text-[10px] tracking-wider uppercase text-theme-text-sec block font-medium">
                Instagram
              </span>
              <span className="text-xs sm:text-sm font-semibold text-theme-text group-hover:text-gold transition-colors truncate block">
                @rj.captures_
              </span>
            </div>
          </a>
        </div>
      </div>
      </div>
    </section>
  )
}
