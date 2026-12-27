import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiArrowLeft, FiX, FiMaximize2, FiBookmark } from 'react-icons/fi'
import { useInView } from '../../hooks/useInView'
import ImageViewer from '../ui/ImageViewer'

const SAVED_FRAMES_KEY = 'rj-saved-frames'

const trackEvent = (name, props = {}) => {
  if (typeof window === 'undefined') return
  window.plausible?.(name, { props })
  window.gtag?.('event', name, props)
}

const readSavedFrames = () => {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(SAVED_FRAMES_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

const CATEGORIES = [
  {
    id: 'nature',
    num: '01',
    title: 'Nature Photography',
    description: 'Landscapes, forests and the raw beauty of nature',
    location: 'Delhi & North India',
    mood: 'Organic · Calm',
    thumbnail: '/images/nature/IMG_20260228_172521.webp',
    images: [
      '/images/nature/IMG_20260228_172521.webp',
      '/images/nature/IMG_20260304_081602.webp',
      '/images/nature/IMG_20260304_165317.webp',
      '/images/nature/IMG_20260307_182107.webp',
      '/images/nature/IMG_20260310_125032~2.webp',
      '/images/nature/IMG_20260310_125041.webp',
    ],
  },
  {
    id: 'sky',
    num: '02',
    title: 'Sky Photography',
    description: 'Sunsets, clouds and celestial moments',
    location: 'Delhi, India',
    mood: 'Golden Hour · Atmospheric',
    thumbnail: '/images/sky/IMG_20250730_161227.webp',
    images: [
      '/images/sky/IMG-20240825-WA0037.webp',
      '/images/sky/IMG_20250730_161227.webp',
      '/images/sky/IMG_20250928_125653.webp',
      '/images/sky/IMG_20260511_182543.webp',
    ],
  },
  {
    id: 'village',
    num: '03',
    title: 'Village Photography',
    description: 'Stories of culture and rural life',
    location: 'Mithila, Bihar',
    mood: 'Timeless · Nostalgic',
    thumbnail: '/images/village/IMG_20230625_170128.webp',
    images: [
      '/images/village/IMG20190727165427~2.webp',
      '/images/village/IMG_20220513_181151.webp',
      '/images/village/IMG_20230625_170128.webp',
      '/images/village/IMG_20250409_142547.webp',
      '/images/village/IMG_20250906_164119.webp',
    ],
  },
  {
    id: 'travel',
    num: '04',
    title: 'Travel Photography',
    description: 'Places, people and unforgettable journeys',
    location: 'India',
    mood: 'Cinematic · Documentary',
    thumbnail: '/images/travel/IMG_20241201_162759~2.webp',
    images: [
      '/images/travel/IMG-20260129-WA0113.webp',
      '/images/travel/IMG_20241129_185851~2.webp',
      '/images/travel/IMG_20241201_162759~2.webp',
      '/images/travel/IMG_20250716_142310.webp',
      '/images/travel/IMG_20260127_210047.webp',
      '/images/travel/IMG_20260128_110708.webp',
    ],
  },
  {
    id: 'portrait',
    num: '05',
    title: 'Portrait Photography',
    description: 'People, emotions and real stories',
    location: 'Delhi & Mithila',
    mood: 'Candid · Expressive',
    thumbnail: '/images/portrait/IMG_20260104_141749.webp',
    images: [
      '/images/portrait/IMG_20260104_141749.webp',
      '/images/portrait/IMG_20260218_130129.webp',
      '/images/portrait/IMG_20260405_132005.webp',
      '/images/portrait/IMG_20260522_203539.webp',
    ],
  },
]

export default function PortfolioSection() {
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [fullscreenIndex, setFullscreenIndex] = useState(null)
  const [savedFrames, setSavedFrames] = useState(() => readSavedFrames())
  const triggerRef = useRef(null)
  const closeButtonRef = useRef(null)

  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

  // Sync URL hash deep links (e.g. #portfolio=village)
  useEffect(() => {
    const syncFromHash = () => {
      const match = window.location.hash.match(/^#portfolio=([a-z0-9-]+)$/i)
      if (!match) return
      const target = CATEGORIES.find((c) => c.id === match[1].toLowerCase())
      if (target) {
        setSelectedCategory(target)
        setFullscreenIndex(null)
        document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })
      }
    }

    syncFromHash()
    window.addEventListener('hashchange', syncFromHash)
    return () => window.removeEventListener('hashchange', syncFromHash)
  }, [])

  // Listen for saved-frames updates from Contact section removals
  useEffect(() => {
    const handleSync = () => setSavedFrames(readSavedFrames())
    window.addEventListener('rj-saved-frames-updated', handleSync)
    return () => window.removeEventListener('rj-saved-frames-updated', handleSync)
  }, [])

  // Prevent background scrolling and focus close button when gallery modal is open
  useEffect(() => {
    if (selectedCategory) {
      document.body.style.overflow = 'hidden'
      closeButtonRef.current?.focus()
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [selectedCategory])

  // Close gallery view on Escape if fullscreen viewer is not active, and restore focus to trigger
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && selectedCategory && fullscreenIndex === null) {
        setSelectedCategory(null)
        window.history.replaceState(null, '', '#portfolio')
        triggerRef.current?.focus()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedCategory, fullscreenIndex])

  const openCategory = (cat, e) => {
    triggerRef.current = e?.currentTarget || (typeof document !== 'undefined' ? document.activeElement : null)
    setSelectedCategory(cat)
    setFullscreenIndex(null)
    window.history.replaceState(null, '', `#portfolio=${cat.id}`)
    trackEvent('category_select', { category: cat.id })
  }

  const closeCategoryGallery = () => {
    setSelectedCategory(null)
    setFullscreenIndex(null)
    window.history.replaceState(null, '', '#portfolio')
    triggerRef.current?.focus()
  }

  const toggleSaveFrame = (src, categoryTitle) => {
    setSavedFrames((prev) => {
      const exists = prev.some((item) => item.src === src)
      const next = exists
        ? prev.filter((item) => item.src !== src)
        : [...prev, { src, category: categoryTitle || selectedCategory?.title || 'Portfolio' }]
      try {
        window.localStorage.setItem(SAVED_FRAMES_KEY, JSON.stringify(next))
        window.dispatchEvent(new CustomEvent('rj-saved-frames-updated'))
      } catch {
        // ignore storage quota errors
      }
      trackEvent('saved_frame_toggle', { action: exists ? 'remove' : 'add' })
      return next
    })
  }

  const isFrameSaved = (src) => savedFrames.some((item) => item.src === src)

  const openLightbox = (idx) => {
    setFullscreenIndex(idx)
    trackEvent('lightbox_open', { category: selectedCategory?.id, index: idx })
  }

  const goToContactWithSaved = () => {
    setSelectedCategory(null)
    setFullscreenIndex(null)
    window.history.replaceState(null, '', '#contact')
    window.setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
    }, 60)
  }

  return (
    <section
      id="portfolio"
      ref={ref}
      className="relative py-10 sm:py-16 w-full md:w-[90%] lg:w-[80%] mx-auto px-4 sm:px-6 md:px-0 overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[radial-gradient(circle,rgba(212,175,55,0.07)_0%,transparent_70%)] rounded-full pointer-events-none" />

      {/* ── Section Header (Matches Screen 2: OUR WORK / Portfolio) ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="mb-5 sm:mb-8"
      >
        <span className="text-gold text-xs sm:text-sm tracking-[0.28em] font-semibold uppercase block mb-2">
          Our Work
        </span>
        <h2 className="font-playfair text-4xl sm:text-5xl md:text-6xl font-bold text-theme-text tracking-tight">
          Portfolio
        </h2>
        <p className="text-sm sm:text-base text-theme-text-sec max-w-xl mt-3 font-light leading-relaxed">
          Explore different worlds through my lens. Each category tells a unique story.
        </p>
        {savedFrames.length > 0 && (
          <button
            type="button"
            onClick={goToContactWithSaved}
            aria-label={`View ${savedFrames.length} saved frames and inquire`}
            className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/15 border border-gold/40 text-xs font-semibold text-gold hover:bg-gold hover:text-black transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold cursor-pointer"
          >
            <FiBookmark className="w-3.5 h-3.5 fill-current" />
            <span>Saved Frames ({savedFrames.length}) → Inquire</span>
          </button>
        )}
      </motion.div>

      {/* ── Animated Frosted-Glass Folder Grid (Adapted from Figma) ── */}
      <div className="mb-2 sm:mb-3 flex items-center justify-between">
        <span className="text-sm sm:text-base font-medium text-theme-text-sec tracking-wide">
          Collections
        </span>
        <span className="text-xs text-theme-text-sec/80 tabular-nums">
          {CATEGORIES.length} albums
        </span>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-3.5 gap-y-4 sm:gap-x-6 sm:gap-y-6 pt-1">
        {CATEGORIES.map((cat, index) => {
          const previewImages = cat.images.slice(0, 4)
          const isLastOdd = index === CATEGORIES.length - 1 && CATEGORIES.length % 2 === 1
          const fanClasses = [
            'translate-x-[-16px] translate-y-[12px] -rotate-[4deg] scale-[0.88] group-hover:translate-x-[-48px] group-hover:translate-y-[-36px] group-hover:-rotate-[18deg] group-hover:scale-100 group-focus-visible:translate-x-[-48px] group-focus-visible:translate-y-[-36px] group-focus-visible:-rotate-[18deg] group-focus-visible:scale-100',
            'translate-x-[-6px] translate-y-[8px] rotate-[1.5deg] scale-[0.9] group-hover:translate-x-[-16px] group-hover:translate-y-[-48px] group-hover:-rotate-[3deg] group-hover:scale-[1.03] group-focus-visible:translate-x-[-16px] group-focus-visible:translate-y-[-48px] group-focus-visible:-rotate-[3deg] group-focus-visible:scale-[1.03]',
            'translate-x-[8px] translate-y-[10px] rotate-[3deg] scale-[0.9] group-hover:translate-x-[18px] group-hover:translate-y-[-42px] group-hover:rotate-[11deg] group-hover:scale-100 group-focus-visible:translate-x-[18px] group-focus-visible:translate-y-[-42px] group-focus-visible:rotate-[11deg] group-focus-visible:scale-100',
            'translate-x-[18px] translate-y-[14px] rotate-[5deg] scale-[0.88] group-hover:translate-x-[48px] group-hover:translate-y-[-28px] group-hover:rotate-[17deg] group-hover:scale-100 group-focus-visible:translate-x-[48px] group-focus-visible:translate-y-[-28px] group-focus-visible:rotate-[17deg] group-focus-visible:scale-100',
          ]

          return (
            <motion.button
              key={cat.id}
              type="button"
              aria-label={`Open ${cat.title} photo gallery`}
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => openCategory(cat, e)}
              className={`group relative flex flex-col items-center text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-2xl pt-3 sm:pt-6 pb-1 cursor-pointer ${
                isLastOdd ? 'col-span-2 lg:col-span-1 w-full max-w-[200px] sm:max-w-[240px] lg:max-w-none mx-auto' : ''
              }`}
            >
              {/* Folder Stage */}
              <div className="relative w-full max-w-[200px] sm:max-w-[240px] aspect-[271/201] mx-auto">
                {/* Soft Contact Shadow */}
                <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-[74%] h-4 rounded-full bg-black/30 blur-md pointer-events-none transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-110" />

                {/* Back Card Layer (Full-Bleed Image Fill, Clean Rounded Shape) */}
                <div className="absolute inset-0 rounded-[18px] sm:rounded-[22px] border border-gold/35 shadow-md overflow-hidden bg-black">
                  <img
                    src={cat.thumbnail.replace('.webp', '-thumb.webp')}
                    alt=""
                    aria-hidden="true"
                    draggable={false}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover select-none scale-105 brightness-75"
                  />
                  <div className="absolute inset-0 bg-black/30 pointer-events-none" />
                </div>

                {/* Fanning Polaroid Previews */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  {previewImages.map((img, pIdx) => (
                    <div
                      key={`${cat.id}-preview-${pIdx}`}
                      className={`absolute w-[42%] aspect-[106/119] bg-[#fffaf0] p-[5px] sm:p-[7px] rounded-[12px] sm:rounded-[14px] border border-gold/40 shadow-[0_6px_18px_rgba(0,0,0,0.3)] transform-gpu will-change-transform transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        fanClasses[pIdx % fanClasses.length]
                      }`}
                      style={{ zIndex: pIdx + 1 }}
                    >
                      <div className="w-full h-full rounded-[8px] sm:rounded-[10px] overflow-hidden bg-black/10">
                        <img
                          src={img.replace('.webp', '-thumb.webp')}
                          alt=""
                          aria-hidden="true"
                          draggable={false}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover select-none"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Front Card Flap (Full-Bleed Image Fill, No Cutout) */}
                <div className="absolute inset-0 z-20 rounded-[18px] sm:rounded-[22px] border border-gold/45 shadow-[0_8px_24px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,243,196,0.4)] overflow-hidden transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-1 origin-bottom bg-black">
                  {/* Full-Bleed Folder Cover Image */}
                  <img
                    src={cat.thumbnail.replace('.webp', '-thumb.webp')}
                    alt={`${cat.title} cover preview`}
                    draggable={false}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover select-none transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  />

                  {/* Subtle Top/Bottom Readability Scrim */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(10,8,4,0.45) 0%, rgba(10,8,4,0.06) 36%, rgba(10,8,4,0.52) 100%)',
                    }}
                  />

                  {/* Category Num & Location */}
                  <span className="absolute top-3 left-3.5 font-playfair text-[11px] sm:text-xs font-bold tracking-[0.2em] !text-[#FFF4DF] drop-shadow">
                    {cat.num}
                  </span>
                  <span className="absolute top-3 right-3.5 text-[9px] sm:text-[11px] font-semibold tracking-wider uppercase !text-[#FFF4DF]/90 truncate max-w-[50%] drop-shadow">
                    {cat.location.split(',')[0]}
                  </span>

                  {/* Subtle Gold Folder Emboss Lines */}
                  <div className="absolute inset-x-[15%] bottom-[14%] h-[1.5px] rounded-full bg-gold/60 shadow-sm" />
                  <div className="absolute inset-x-[15%] bottom-[8%] h-[1.5px] rounded-full bg-gold/45 shadow-sm" />
                </div>
              </div>

              {/* Label & Photo Count Pill (Matches Figma Final Output) */}
              <div className="mt-2.5 sm:mt-3.5 flex flex-col items-center gap-1">
                <h3 className="font-playfair text-base sm:text-xl font-bold text-theme-text group-hover:text-gold transition-colors leading-tight">
                  {cat.title.replace(' Photography', '')}
                </h3>
                <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-theme-card border border-theme-border group-hover:border-gold/50 text-[11px] sm:text-xs font-medium text-theme-text group-hover:text-gold tabular-nums shadow-sm transition-colors">
                  {cat.images.length} Photos
                </span>
              </div>
            </motion.button>
          )
        })}
      </div>

      {/* ── Step 1: Category Photos Arrangement Gallery Overlay ── */}
      <AnimatePresence>
        {selectedCategory && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedCategory.title} Photo Gallery`}
            className="fixed inset-0 z-[99999] bg-black/95 backdrop-blur-md overflow-y-auto flex flex-col"
          >
            {/* Sticky Top Bar */}
            <div className="sticky top-0 z-30 bg-black/85 backdrop-blur-xl border-b border-white/10 px-4 sm:px-8 py-3.5 sm:py-4 flex items-center justify-between shadow-lg">
              <button
                type="button"
                onClick={closeCategoryGallery}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/5 border border-white/10 !text-white/80 hover:text-gold hover:border-gold/50 hover:bg-gold/10 flex items-center justify-center transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold cursor-pointer flex-shrink-0"
                aria-label="Back to Portfolio Categories"
              >
                <FiArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 !text-gold" />
              </button>

              <h3 className="font-playfair text-base sm:text-xl font-bold !text-white text-center truncate px-3">
                {selectedCategory.title}
              </h3>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeCategoryGallery}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/5 border border-white/10 !text-white/80 hover:text-gold hover:border-gold/50 hover:bg-gold/10 flex items-center justify-center transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold cursor-pointer flex-shrink-0"
                aria-label="Close Gallery View"
              >
                <FiX className="w-4 h-4 sm:w-5 sm:h-5 !text-gold" />
              </button>
            </div>

            {/* Gallery Arrangement Body */}
            <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 py-6 sm:py-10 pb-[calc(6rem+env(safe-area-inset-bottom))]">
              {/* Group Label (Adapted from Figma Story Gallery Header) */}
              <div className="mb-4 sm:mb-6 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-base sm:text-lg font-normal !text-[#B5A58C] block">
                    {selectedCategory.location}
                  </span>
                  <p className="text-xs sm:text-sm !text-white/65 font-light mt-0.5">
                    {selectedCategory.description}
                  </p>
                </div>
                {savedFrames.length > 0 && (
                  <button
                    type="button"
                    onClick={goToContactWithSaved}
                    aria-label={`Attach ${savedFrames.length} saved frames to inquiry`}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gold/20 border border-gold/50 text-[11px] font-semibold !text-gold hover:bg-gold hover:!text-black transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold cursor-pointer"
                  >
                    <FiBookmark className="w-3 h-3 fill-current" />
                    <span>{savedFrames.length} Saved → Attach</span>
                  </button>
                )}
              </div>

              {/* 2-Column Mobile / 3-4 Column Desktop Landscape Photo Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
                {selectedCategory.images.map((img, idx) => {
                  const saved = isFrameSaved(img)
                  return (
                    <div
                      key={`${selectedCategory.id}-${idx}`}
                      className="group relative aspect-[163.5/105] rounded-[8px] sm:rounded-xl overflow-hidden border border-white/10 hover:border-gold/60 bg-black shadow-[0_4px_12px_rgba(0,0,0,0.35)] transition-[border-color,box-shadow] duration-300"
                    >
                      <motion.button
                        type="button"
                        aria-label={`View photo ${idx + 1} of ${selectedCategory.title} in fullscreen`}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35, delay: idx * 0.04 }}
                        onClick={() => openLightbox(idx)}
                        className="w-full h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold text-left cursor-pointer block"
                      >
                        <img
                          src={img.replace('.webp', '-thumb.webp')}
                          alt={`${selectedCategory.title} capture ${idx + 1}`}
                          loading="lazy"
                          decoding="async"
                          draggable={false}
                          onContextMenu={(e) => e.preventDefault()}
                          onDragStart={(e) => e.preventDefault()}
                          className="w-full h-full object-cover select-none transition-transform duration-500 group-hover:scale-105"
                        />

                        {/* Gradient & Hover Expand Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-3 sm:p-4">
                          <span className="text-[11px] font-sans font-medium !text-white/90 tracking-wider">
                            {String(idx + 1).padStart(2, '0')} / {String(selectedCategory.images.length).padStart(2, '0')}
                          </span>
                          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gold/20 border border-gold/60 text-gold flex items-center justify-center shadow">
                            <FiMaximize2 className="w-3.5 h-3.5" />
                          </div>
                        </div>
                      </motion.button>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          toggleSaveFrame(img, selectedCategory.title)
                        }}
                        aria-label={saved ? `Remove photo ${idx + 1} from shortlist` : `Save photo ${idx + 1} to shortlist`}
                        aria-pressed={saved}
                        className={`absolute top-2 right-2 z-10 w-8 h-8 rounded-full flex items-center justify-center border backdrop-blur-md transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold cursor-pointer ${
                          saved
                            ? 'bg-gold border-gold text-black opacity-100'
                            : 'bg-black/65 border-white/20 !text-white/85 hover:border-gold hover:!text-gold opacity-85 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100'
                        }`}
                      >
                        <FiBookmark className={`w-3.5 h-3.5 ${saved ? 'fill-current' : ''}`} />
                      </button>
                    </div>
                  )
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Step 2: Fullscreen Lightbox (Opens on Photo Click) ── */}
      {selectedCategory && fullscreenIndex !== null && (
        <ImageViewer
          images={selectedCategory.images}
          currentIndex={fullscreenIndex}
          isOpen={fullscreenIndex !== null}
          onClose={() => setFullscreenIndex(null)}
          categoryTitle={selectedCategory.title}
          meta={selectedCategory.images.map((_, idx) => ({
            title: `${selectedCategory.title} #${idx + 1}`,
            location: selectedCategory.location,
            mood: selectedCategory.mood,
          }))}
          isSaved={isFrameSaved}
          onToggleSave={toggleSaveFrame}
        />
      )}
    </section>
  )
}
