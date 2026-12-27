import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from '../../hooks/useInView'
import {
  FiMapPin,
  FiSun,
  FiHome,
  FiUser,
  FiCamera,
  FiPlay,
  FiX,
  FiGrid,
  FiPlus,
} from 'react-icons/fi'

const STATS = [
  { value: '5+', label: 'Categories' },
  { value: '200+', label: 'Photos' },
  { value: '3+', label: 'Years Journey' },
  { value: '∞', label: 'Stories to Capture' },
]

const EXPERTISE = [
  {
    title: 'Nature',
    subtitle: 'Photography',
    icon: (
      <svg
        className="w-5 h-5 text-gold flex-shrink-0"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="m8 17 4-5 4 5M3 20l6-9 4 5 5-8 3 12H3z"
        />
      </svg>
    ),
  },
  {
    title: 'Sky & Sunset',
    subtitle: 'Photography',
    icon: <FiSun className="w-5 h-5 text-gold flex-shrink-0" />,
  },
  {
    title: 'Village Life',
    subtitle: 'Photography',
    icon: <FiHome className="w-5 h-5 text-gold flex-shrink-0" />,
  },
  {
    title: 'Travel',
    subtitle: 'Photography',
    icon: (
      <svg
        className="w-5 h-5 text-gold flex-shrink-0"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
        />
      </svg>
    ),
  },
  {
    title: 'Portrait',
    subtitle: 'Photography',
    icon: <FiUser className="w-5 h-5 text-gold flex-shrink-0" />,
  },
  {
    title: 'Cinematic',
    subtitle: 'Storytelling',
    icon: <FiCamera className="w-5 h-5 text-gold flex-shrink-0" />,
  },
]

export default function About() {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false)
  const closeButtonRef = useRef(null)

  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

  useEffect(() => {
    if (!isVideoModalOpen) return

    closeButtonRef.current?.focus()

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsVideoModalOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isVideoModalOpen])

  const scrollToPortfolio = () => {
    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="about"
      ref={ref}
      className="relative py-14 sm:py-20 w-full md:w-[90%] lg:w-[80%] mx-auto px-4 sm:px-6 md:px-0 overflow-hidden text-theme-text"
    >
      {/* ── Background Subtle Glow ── */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(212,175,55,0.07)_0%,transparent_70%)] rounded-full pointer-events-none" />

      {/* ── Section Header (Matches Portfolio / Moments / Social Profiles) ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="text-left mb-8 sm:mb-12"
      >
        <span className="text-gold text-xs sm:text-sm tracking-[0.28em] font-semibold uppercase block mb-2">
          About Me
        </span>
        <h2 className="font-playfair text-4xl sm:text-5xl md:text-6xl font-bold text-theme-text tracking-tight">
          My Profile
        </h2>
        <p className="text-sm sm:text-base text-theme-text-sec max-w-xl mt-3 font-light leading-relaxed">
          The story, vision, and craft behind RJ Captures.
        </p>
      </motion.div>

      {/* ── Mobile Profile Card (Glass Portrait Layout) ── */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="sm:hidden relative w-full max-w-sm mx-auto aspect-[3/4.2] rounded-[2rem] overflow-hidden border border-white/15 bg-black shadow-2xl mb-10"
      >
        <img
          src="/images/profile.webp"
          alt="Rohan Jha — Photographer"
          className="absolute inset-0 w-full h-full object-cover object-[50%_15%]"
        />

        {/* Progressive Frosted Blur Fade */}
        <div
          className="absolute inset-x-0 bottom-0 h-[55%] pointer-events-none"
          style={{
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            maskImage: 'linear-gradient(to top, black 0%, black 42%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to top, black 0%, black 42%, transparent 100%)',
          }}
        />

        {/* Contrast Gradient Scrim */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(to top, rgba(10,10,12,0.92) 0%, rgba(10,10,12,0.62) 34%, transparent 62%)',
          }}
        />

        {/* Bottom Overlay Content */}
        <div className="absolute inset-x-0 bottom-0 p-6 z-10 text-left">
          <div className="flex items-center gap-2">
            <h2 className="font-playfair text-[1.75rem] font-bold tracking-tight leading-none !text-white">
              Rohan Jha
            </h2>
            <svg
              aria-label="Verified photographer"
              className="w-5 h-5 flex-shrink-0 text-white"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2l2.4 2.1 3.1-.3.9 3 2.7 1.6-.7 3.1 1.6 2.7-2.2 2.2.3 3.1-3 .9-1.6 2.7-3.1-.7-2.7 1.6-2.2-2.2-3.1.3-.9-3-2.7-1.6.7-3.1L2 12l2.2-2.2-.3-3.1 3-.9 1.6-2.7 3.1.7L12 2zm-1.1 13.4l5.2-5.2-1.4-1.4-3.8 3.8-1.8-1.8-1.4 1.4 3.2 3.2z" />
            </svg>
          </div>

          <p className="text-[13.5px] !text-white/85 leading-relaxed font-normal mt-2.5">
            Cinematic photographer capturing nature, skies, and village life from Delhi, India.
          </p>

          <div className="mt-5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-4 !text-white/90 text-sm font-medium tabular-nums">
              <span className="inline-flex items-center gap-1.5">
                <FiCamera className="w-4 h-4 !text-white/75" />
                <span>200+</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FiGrid className="w-4 h-4 !text-white/75" />
                <span>5+</span>
              </span>
            </div>

            <a
              href="https://www.instagram.com/rj.captures_/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow RJ Captures on Instagram"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white text-black text-sm font-semibold shadow-lg hover:bg-gold active:scale-95 transition-transform transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <span>Follow</span>
              <FiPlus className="w-4 h-4" />
            </a>
          </div>
        </div>
      </motion.div>

      {/* ══════════════════════════════════════════════════════════════════
          1. TOP HERO (TABLET / DESKTOP): BIO (LEFT) + PHOTOGRAPHER PHOTO (RIGHT BLENDED)
          ══════════════════════════════════════════════════════════════════ */}
      <div className="hidden sm:flex relative min-h-[480px] items-center justify-between overflow-hidden rounded-3xl bg-theme-bg-sec border border-theme-border mb-16">
        {/* ── Photographer Photo (Full Screen Width on Mobile, Right Half on Desktop) ── */}
        <div className="absolute inset-0 sm:inset-auto sm:right-0 sm:top-0 sm:bottom-0 w-full sm:w-1/2 pointer-events-none z-0">
          <img
            src="/images/profile.webp"
            alt="Rohan Jha — Photographer"
            className="w-full h-full object-cover object-[65%_18%] sm:object-[55%_20%]"
          />
          {/* Mobile left-edge fade */}
          <div
            className="sm:hidden absolute inset-0"
            style={{
              background:
                'linear-gradient(to right, var(--color-about-fade) 0%, var(--color-about-fade) 22%, transparent 58%)',
            }}
          />
          {/* Desktop subtle edge feather (keeps face & portrait crisp and un-washed) */}
          <div
            className="hidden sm:block absolute inset-0"
            style={{
              background:
                'linear-gradient(to right, var(--color-about-fade) 0%, transparent 28%)',
            }}
          />
          {/* Bottom soft fade into theme background */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to top, var(--color-about-fade) 0%, transparent 25%)',
            }}
          />
        </div>

        {/* ── Left Content: About Me, Title, Location, Bio, Signature ── */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="relative z-10 w-full max-w-md sm:max-w-none sm:w-1/2 pr-4 py-10 sm:pl-12 sm:pr-6"
        >
          {/* Overline */}
          <div className="mb-3">
            <span className="text-[10px] sm:text-xs font-semibold tracking-[0.28em] text-theme-text-sec uppercase">
              About Me
            </span>
          </div>

          {/* Name: Rohan Jha in Large Playfair Display */}
          <h2 className="font-playfair text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight text-theme-text">
            <span className="text-theme-text">Rohan </span>
            <span className="text-gold">Jha</span>
          </h2>

          {/* Subtitle / Location */}
          <div className="flex items-center gap-2 text-xs sm:text-sm text-theme-text-sec font-medium mt-2">
            <span>Photographer</span>
            <span className="opacity-40">|</span>
            <span className="flex items-center gap-1 text-theme-text">
              <FiMapPin className="text-gold text-xs" />
              Delhi, India
            </span>
          </div>

          {/* Narrative Bio */}
          <p className="text-theme-text-sec text-sm sm:text-base leading-relaxed font-light mt-4 max-w-md">
            I am a passionate photographer capturing the beauty of nature, skies,
            and village life through cinematic visuals. Every frame tells a story,
            and I strive to preserve the raw emotions and breathtaking moments that
            our world offers.
          </p>

          {/* Cursive Signature: Rohan Jha */}
          <div className="mt-4 pt-1">
            <span className="font-serif italic text-3xl sm:text-4xl text-gold font-light tracking-wide select-none">
              Rohan Jha
            </span>
          </div>
        </motion.div>
      </div>

      {/* ══════════════════════════════════════════════════════════════════
          2. HORIZONTAL STATS (Borderless & Open Flow)
          ══════════════════════════════════════════════════════════════════ */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.15 }}
        className="mb-12 sm:mb-16 py-6 border-y border-theme-border grid grid-cols-2 gap-y-5 sm:gap-y-0 sm:flex sm:items-center sm:justify-between sm:divide-x sm:divide-theme-border text-center"
      >
        {STATS.map((stat) => (
          <div key={stat.label} className="sm:flex-1 px-2 sm:px-3">
            <span className="block font-playfair text-2xl sm:text-3xl font-bold text-gold leading-tight">
              {stat.value}
            </span>
            <span className="block text-[10px] sm:text-xs font-sans tracking-wider uppercase text-theme-text-sec font-medium mt-1 sm:whitespace-nowrap">
              {stat.label}
            </span>
          </div>
        ))}
      </motion.div>

      {/* ══════════════════════════════════════════════════════════════════
          3. MY EXPERTISE (Borderless & Cinematic Typography)
          ══════════════════════════════════════════════════════════════════ */}
      <div className="mb-16 sm:mb-20 py-2 sm:py-4">
        {/* Section Tag */}
        <div className="mb-7 sm:mb-8">
          <span className="text-xs sm:text-sm font-semibold tracking-[0.25em] text-theme-text-sec uppercase">
            My Expertise
          </span>
        </div>

        {/* 6 Expertise Items (Borderless & Balanced Across Laptop Width) */}
        <div className="grid grid-cols-1 min-[380px]:grid-cols-2 sm:grid-cols-3 2xl:grid-cols-6 gap-y-5 sm:gap-y-7 gap-x-4 sm:gap-x-6">
          {EXPERTISE.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              className="group flex items-center gap-3.5 text-left py-2"
            >
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center text-gold group-hover:scale-110 transition-transform flex-shrink-0 [&_svg]:w-5 [&_svg]:h-5 sm:[&_svg]:w-6 sm:[&_svg]:h-6">
                {item.icon}
              </div>
              <div className="leading-tight min-w-0">
                <span className="block text-sm sm:text-base font-semibold text-theme-text group-hover:text-gold transition-colors">
                  {item.title}
                </span>
                <span className="block text-xs sm:text-sm text-theme-text-sec font-light mt-1">
                  {item.subtitle}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════════
          4. BEHIND THE LENS (QUOTE) + GLIMPSE OF MY JOURNEY (VIDEO CARD)
          ══════════════════════════════════════════════════════════════════ */}
      <div className="mb-12 sm:mb-14">
        {/* Tag */}
        <div className="mb-3">
          <span className="text-[10px] sm:text-xs font-semibold tracking-[0.25em] text-theme-text-sec uppercase">
            Behind the Lens
          </span>
        </div>

        {/* Quote in Gold Serif */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-6"
        >
          <blockquote className="font-playfair italic text-xl sm:text-3xl text-gold font-normal leading-snug drop-shadow-md">
            &ldquo;Finding extraordinary beauty in ordinary moments.&rdquo;
          </blockquote>
        </motion.div>

        {/* Video / Glimpse Card */}
        <motion.button
          type="button"
          aria-label="Watch a glimpse of my journey"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          onClick={() => setIsVideoModalOpen(true)}
          className="w-full text-left group relative aspect-[16/8] sm:aspect-[16/6] max-h-[440px] rounded-3xl overflow-hidden border border-theme-border hover:border-gold/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold shadow-2xl bg-black cursor-pointer transition-all duration-300 block"
        >
          {/* Landscape Photo Silhouette */}
          <img
            src="/images/hero/IMG_20241015_162056.webp"
            alt="Photographer at golden sunset over horizon"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
            loading="lazy"
          />

          {/* Dark Cinematic Vignette Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/40 group-hover:bg-black/35 transition-colors duration-300" />

          {/* Center Play Button */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-13 h-13 sm:w-16 sm:h-16 rounded-full bg-white/20 border border-white/50 backdrop-blur-md flex items-center justify-center text-white shadow-2xl group-hover:scale-115 group-hover:bg-gold group-hover:text-black group-hover:border-gold transition-all duration-300">
              <FiPlay className="w-5 h-5 sm:w-6 sm:h-6 ml-0.5 fill-current" />
            </div>
          </div>

          {/* Bottom Right Caption: A Glimpse of My Journey */}
          <div className="absolute bottom-4 right-5 sm:bottom-6 sm:right-7">
            <span className="text-[10px] sm:text-xs tracking-[0.25em] text-white/80 font-medium uppercase drop-shadow">
              A Glimpse of My Journey
            </span>
          </div>
        </motion.button>
      </div>

      {/* ══════════════════════════════════════════════════════════════════
          5. CTA BUTTON: EXPLORE MY WORK →
          ══════════════════════════════════════════════════════════════════ */}
      <div className="text-center md:text-left pt-2">
        <button
          onClick={scrollToPortfolio}
          className="w-full sm:w-auto px-10 py-4 rounded-full font-bold text-xs sm:text-sm tracking-widest uppercase bg-gradient-to-r from-[#e8c547] via-[#dfb93c] to-[#d4af37] text-black shadow-lg shadow-gold/25 hover:shadow-gold/45 hover:scale-105 active:scale-95 transition-all duration-300 inline-flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>Explore My Work</span>
          <span className="font-sans font-bold">→</span>
        </button>
      </div>

      {/* ── Journey Video Modal (When Play Button Clicked) ── */}
      <AnimatePresence>
        {isVideoModalOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="A Glimpse of My Journey Video"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[99999] bg-black/95 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-8"
            onClick={() => setIsVideoModalOpen(false)}
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setIsVideoModalOpen(false)}
              className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold text-white text-xl transition-colors cursor-pointer"
              aria-label="Close video preview"
            >
              <FiX />
            </button>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl aspect-video rounded-2xl overflow-hidden border border-gold/40 shadow-2xl bg-black relative"
            >
              <iframe
                src="https://www.youtube-nocookie.com/embed?listType=user_uploads&list=rohanjha9260&autoplay=1"
                title="Rohan Jha — Photography Journey"
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
