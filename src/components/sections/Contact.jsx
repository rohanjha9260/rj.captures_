import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../../hooks/useInView'
import { FiMail, FiInstagram, FiCheckCircle } from 'react-icons/fi'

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

  const [status, setStatus] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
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
      setIsSubmitting(false)
      return
    }

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setStatus({
          type: 'success',
          message: 'Thank you! Your message has been sent successfully.',
        })
        setFormData({ name: '', email: '', subject: '', message: '' })
      } else {
        setStatus({
          type: 'error',
          message: 'Failed to send message. Please try again or reach out directly.',
        })
      }
    } catch {
      setStatus({
        type: 'error',
        message: 'A network error occurred. Please try again or contact me directly.',
      })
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
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[350px] bg-gold/3 rounded-full blur-3xl pointer-events-none" />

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
            className={`p-4 rounded-xl flex items-center gap-2.5 text-xs sm:text-sm ${
              status.type === 'success'
                ? 'bg-emerald-500/15 border border-emerald-500/30 text-emerald-500'
                : 'bg-red-500/15 border border-red-500/30 text-red-500'
            }`}
          >
            <FiCheckCircle className="flex-shrink-0 text-base" />
            <span>{status.message}</span>
          </div>
        )}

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
