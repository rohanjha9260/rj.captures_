import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FiInstagram,
  FiYoutube,
  FiMapPin,
} from 'react-icons/fi'
import { FaFacebookF, FaPinterestP, FaFlag, FaFlickr } from 'react-icons/fa'

// 5 curated cinematic wallpapers matching the luxury aesthetic in the design
const SLIDES = [
  {
    id: 1,
    image: '/images/hero/IMG_20241015_162056.webp',
    alt: 'Golden cinematic sunset and horizon landscape',
  },
  {
    id: 2,
    image: '/images/hero/IMG_20250411_182007~2.webp',
    alt: 'Serene nature landscape at dusk',
  },
  {
    id: 3,
    image: '/images/sky/IMG_20250730_161227.webp',
    alt: 'Golden celestial sunset sky',
  },
  {
    id: 4,
    image: '/images/hero/IMG_20250821_174734~2.webp',
    alt: 'Village cultural twilight moment',
  },
  {
    id: 5,
    image: '/images/hero/IMG_20251001_204952.webp',
    alt: 'Atmospheric journey and night lights',
  },
]

const SOCIAL_LINKS = [
  {
    name: 'Instagram',
    icon: FiInstagram,
    url: 'https://www.instagram.com/rj.captures_/',
    external: true,
  },
  {
    name: 'YouTube',
    icon: FiYoutube,
    url: 'https://www.youtube.com/@rohanjha9260',
    external: true,
  },
  {
    name: 'Pinterest',
    icon: FaPinterestP,
    url: 'https://pin.it/ChesusyZS',
    external: true,
  },
  {
    name: 'Facebook Page',
    icon: FaFlag,
    url: 'https://www.facebook.com/share/1AKTfYzjN3/',
    external: true,
  },
  {
    name: 'Facebook',
    icon: FaFacebookF,
    url: 'https://www.facebook.com/profile.php?id=61574357384042',
    external: true,
  },
  {
    name: 'Flickr',
    icon: FaFlickr,
    url: 'https://www.flickr.com/people/205114989@N07/',
    external: true,
  },
]

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0)

  // Auto-advance slides every 7 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length)
    }, 7000)
    return () => clearInterval(timer)
  }, [])

  const scrollToPortfolio = () => {
    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      className="relative w-full min-h-[100dvh] overflow-hidden bg-black text-white flex flex-col justify-between select-none"
    >
      {/* ── Layer 1: Background Carousel Slides with Ken Burns Effect ── */}
      <div className="absolute inset-0 overflow-hidden z-0">
        <AnimatePresence initial={false}>
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: [0.4, 0, 0.2, 1] }}
            className="absolute inset-0 w-full h-full"
          >
            <img
              src={SLIDES[currentSlide].image}
              alt={SLIDES[currentSlide].alt}
              className="w-full h-full object-cover object-center"
              loading={currentSlide === 0 ? 'eager' : 'lazy'}
            />
          </motion.div>
        </AnimatePresence>

        {/* ── Layer 2: Atmospheric & Vignette Gradients ── */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/30 to-black/90 pointer-events-none z-1" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-transparent pointer-events-none z-1" />
        <div className="absolute inset-0 hero-vignette pointer-events-none z-1" />
      </div>

      {/* ── Spacer for Top Navbar ── */}
      <div className="h-20 sm:h-24 w-full relative z-10" />

      {/* ── Layer 3: Main Left-Aligned Hero Content ── */}
      <div className="relative z-10 w-full md:w-[90%] lg:w-[80%] mx-auto px-4 sm:px-6 md:px-0 py-4 sm:py-6 flex-1 flex flex-col justify-center">
        <div className="max-w-xl">
          {/* Overline Category */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-2.5 sm:mb-3"
          >
            <span className="text-[11px] sm:text-xs tracking-[0.28em] font-semibold uppercase text-white/75">
              Cinematic Photography
            </span>
          </motion.div>

          {/* Main Title: RJ Captures */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35 }}
          >
            <h1 className="font-playfair text-4xl min-[380px]:text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.05] drop-shadow-2xl">
              <span className="text-white">RJ </span>
              <span className="bg-gradient-to-r from-[#ffffff] via-[#f7e6b5] to-[#d4af37] bg-clip-text text-transparent">
                Captures
              </span>
            </h1>
          </motion.div>

          {/* Subtitle Tags */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-2.5 sm:mt-3"
          >
            <p className="text-xs sm:text-sm tracking-[0.22em] uppercase font-medium text-white/80">
              Capturing Nature · Sky · Village Life
            </p>
          </motion.div>

          {/* Poetic Narrative / Story Quote */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.75 }}
            className="mt-5 sm:mt-6"
          >
            <p className="font-playfair text-base sm:text-lg text-white/90 leading-relaxed font-normal max-w-sm sm:max-w-lg">
              Every frame holds a story.
              <br />
              I capture the moments that deserve to last forever.
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 max-w-xs sm:max-w-none"
          >
            {/* Primary Gold Pill Button */}
            <button
              onClick={scrollToPortfolio}
              className="group relative px-8 py-3.5 rounded-full font-bold text-xs sm:text-sm tracking-widest uppercase bg-gradient-to-r from-[#e8c547] via-[#dfb93c] to-[#d4af37] text-black shadow-lg shadow-gold/25 hover:shadow-gold/45 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Explore My Work</span>
              <span className="transition-transform duration-300 group-hover:translate-x-1 font-sans">
                →
              </span>
            </button>

            {/* Secondary Glass Outline Pill Button */}
            <button
              onClick={scrollToAbout}
              className="px-8 py-3.5 rounded-full font-semibold text-xs sm:text-sm tracking-widest uppercase border border-gold/50 text-white bg-black/25 backdrop-blur-sm hover:border-gold hover:bg-gold/15 hover:text-gold hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center cursor-pointer"
            >
              My Story
            </button>
          </motion.div>
        </div>
      </div>

      {/* ── Layer 4: Bottom Section (Delhi India Pill & Socials on Right) ── */}
      <div className="relative z-10 w-full md:w-[90%] lg:w-[80%] mx-auto px-4 sm:px-6 md:px-0 pb-[calc(9rem+env(safe-area-inset-bottom))] md:pb-8 flex items-end justify-end">
        {/* Location Pill & Socials */}
        <div className="flex flex-col items-end gap-3">
          {/* Delhi India Pill (Matches Mobile Mockup Screen 1) */}
          <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-black/55 backdrop-blur-md border border-gold/30 shadow-lg text-xs text-white/90">
            <FiMapPin className="text-gold text-xs" />
            <span className="tracking-wider text-[11px] font-medium uppercase">
              Delhi, India
            </span>
          </div>

          {/* Social Icons for Desktop */}
          <div className="hidden sm:flex items-center gap-4 text-white/70">
            {SOCIAL_LINKS.map((item) => {
              const Icon = item.icon
              return (
                <a
                  key={item.name}
                  href={item.url}
                  {...(item.external
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                  title={item.name}
                  aria-label={item.name}
                  className="hover:text-gold hover:scale-115 active:scale-95 transition-all duration-300 p-1"
                >
                  <Icon className="w-4 h-4" />
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
