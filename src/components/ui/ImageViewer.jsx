import React, { useState, useEffect, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiX, FiChevronLeft, FiChevronRight, FiInfo, FiBookmark } from 'react-icons/fi'

const ImageViewer = ({
  images,
  currentIndex,
  isOpen,
  onClose,
  meta = [],
  categoryTitle = '',
  isSaved = false,
  onToggleSave,
}) => {
  const [activeIndex, setActiveIndex] = useState(currentIndex)
  const [prevPropIndex, setPrevPropIndex] = useState(currentIndex)
  const [showInfo, setShowInfo] = useState(false)
  const dialogRef = useRef(null)
  const closeButtonRef = useRef(null)
  const previousFocusRef = useRef(null)
  const wasOpenRef = useRef(false)

  if (currentIndex !== prevPropIndex) {
    setPrevPropIndex(currentIndex)
    setActiveIndex(currentIndex)
    setShowInfo(false)
  }

  // Keyboard navigation, focus trap & focus restoration
  useEffect(() => {
    if (!isOpen) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false
        const prev = previousFocusRef.current
        if (prev && prev.isConnected) {
          prev.focus()
        }
        previousFocusRef.current = null
      }
      return
    }

    wasOpenRef.current = true
    previousFocusRef.current =
      typeof document !== 'undefined' ? document.activeElement : null
    closeButtonRef.current?.focus()

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (showInfo) {
          setShowInfo(false)
          return
        }
        onClose()
        return
      }
      if (e.key === 'ArrowRight') {
        setActiveIndex((i) => (i + 1) % images.length)
        return
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((i) => (i - 1 + images.length) % images.length)
        return
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll(
            'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
          )
        )
        if (focusables.length === 0) {
          e.preventDefault()
          return
        }
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey) {
          if (
            document.activeElement === first ||
            !dialogRef.current.contains(document.activeElement)
          ) {
            e.preventDefault()
            last.focus()
          }
        } else if (
          document.activeElement === last ||
          !dialogRef.current.contains(document.activeElement)
        ) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, images.length, onClose, showInfo])

  const goNext = useCallback((e) => {
    e.stopPropagation()
    setActiveIndex((i) => (i + 1) % images.length)
  }, [images.length])

  const goPrev = useCallback((e) => {
    e.stopPropagation()
    setActiveIndex((i) => (i - 1 + images.length) % images.length)
  }, [images.length])

  if (!isOpen || !images.length) return null

  const currentSrc = images[activeIndex]
  const currentMeta = meta[activeIndex] || null
  const exifEntries = currentMeta
    ? [
        ['Focal Length', currentMeta.focalLength],
        ['Aperture', currentMeta.aperture],
        ['Shutter', currentMeta.shutterSpeed],
        ['ISO', currentMeta.iso],
        ['Gear', currentMeta.gear],
        ['Location', currentMeta.location],
        ['Mood', currentMeta.mood],
      ].filter(([, val]) => Boolean(val))
    : []
  const savedState = typeof isSaved === 'function' ? isSaved(currentSrc) : Boolean(isSaved)

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Image Lightbox Viewer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[99999] flex items-center justify-center"
          style={{ background: 'rgba(0,0,0,0.97)' }}
          onClick={onClose}
        >
          {/* Top-right Controls: Save, EXIF Info & Close */}
          <div
            className="absolute top-[max(1.25rem,env(safe-area-inset-top))] sm:top-5 right-4 sm:right-5 z-[100001] flex items-center gap-2"
            onClick={(e) => e.stopPropagation()}
          >
            {onToggleSave && (
              <motion.button
                type="button"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.12 }}
                onClick={() => onToggleSave(currentSrc, categoryTitle)}
                aria-label={savedState ? 'Remove frame from shortlist' : 'Save frame to shortlist'}
                aria-pressed={savedState}
                className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center cursor-pointer border backdrop-blur-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold transition-all duration-200 shadow-lg ${
                  savedState
                    ? 'bg-gold border-gold text-black'
                    : 'bg-black/80 border-gold/40 text-gold hover:bg-gold/20 hover:border-gold/70'
                }`}
              >
                <FiBookmark className={`w-4 h-4 sm:w-5 sm:h-5 ${savedState ? 'fill-current' : ''}`} />
              </motion.button>
            )}

            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.14 }}
              onClick={() => setShowInfo((prev) => !prev)}
              aria-label={showInfo ? 'Hide photo details' : 'Show photo details'}
              aria-expanded={showInfo}
              className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center cursor-pointer border backdrop-blur-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold transition-all duration-200 shadow-lg ${
                showInfo
                  ? 'bg-gold border-gold text-black'
                  : 'bg-black/80 border-gold/40 text-gold hover:bg-gold/20 hover:border-gold/70'
              }`}
            >
              <FiInfo className="w-4 h-4 sm:w-5 sm:h-5" />
            </motion.button>

            <motion.button
              ref={closeButtonRef}
              type="button"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15 }}
              onClick={onClose}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full
                         flex items-center justify-center cursor-pointer
                         bg-black/80 border border-gold/40 backdrop-blur-xl
                         hover:bg-gold/20 hover:border-gold/70 hover:scale-105
                         focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold
                         transition-all duration-200 shadow-lg"
              aria-label="Close image viewer"
            >
              <FiX className="w-5 h-5 text-gold" />
            </motion.button>
          </div>

          {/* Previous button — vertically centered, left side, not overlapping image */}
          {images.length > 1 && (
            <motion.button
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              onClick={goPrev}
              className="absolute left-2 sm:left-4 md:left-6 top-1/2 -translate-y-1/2 z-[100001]
                         w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full
                         flex items-center justify-center cursor-pointer
                         bg-black/75 border border-gold/25 backdrop-blur-xl
                         hover:bg-gold/15 hover:border-gold/50 hover:scale-110
                         transition-all duration-300 shadow-md"
              aria-label="Previous image"
            >
              <FiChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 text-gold" />
            </motion.button>
          )}

          {/* Next button */}
          {images.length > 1 && (
            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              onClick={goNext}
              className="absolute right-2 sm:right-4 md:right-6 top-1/2 -translate-y-1/2 z-[100001]
                         w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full
                         flex items-center justify-center cursor-pointer
                         bg-black/75 border border-gold/25 backdrop-blur-xl
                         hover:bg-gold/15 hover:border-gold/50 hover:scale-110
                         transition-all duration-300 shadow-md"
              aria-label="Next image"
            >
              <FiChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-gold" />
            </motion.button>
          )}

          {/* Main image — centered vertically & horizontally */}
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="relative z-[99999] w-full max-w-full min-w-0 flex items-center justify-center px-14 sm:px-20 md:px-24"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={currentSrc}
              alt={currentMeta?.title || `${categoryTitle || 'Portfolio'} photo ${activeIndex + 1}`}
              onContextMenu={(e) => e.preventDefault()}
              onDragStart={(e) => e.preventDefault()}
              className="max-w-full max-h-[80dvh] sm:max-h-[86dvh] w-auto h-auto
                         object-contain rounded-lg select-none"
              style={{
                boxShadow: '0 20px 60px rgba(0,0,0,0.9), 0 0 1px rgba(212,175,55,0.25)',
                WebkitUserDrag: 'none',
              }}
              draggable={false}
            />
          </motion.div>

          {/* Toggleable EXIF / Gear Drawer */}
          <AnimatePresence>
            {showInfo && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 16 }}
                transition={{ duration: 0.2 }}
                onClick={(e) => e.stopPropagation()}
                className="fixed bottom-[calc(4rem+env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 z-[100002] w-[calc(100vw-2rem)] max-w-md rounded-2xl bg-black/90 border border-gold/30 backdrop-blur-xl px-4 py-3.5 text-left shadow-2xl"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-semibold tracking-[0.2em] uppercase text-gold">
                    {categoryTitle || 'Frame Details'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowInfo(false)}
                    aria-label="Close photo details"
                    className="p-1 rounded-full text-gold/70 hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold cursor-pointer"
                  >
                    <FiX className="w-3.5 h-3.5" />
                  </button>
                </div>

                {exifEntries.length > 0 ? (
                  <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
                    {exifEntries.map(([label, value]) => (
                      <div key={label}>
                        <dt className="text-[10px] uppercase tracking-wider text-white/50">
                          {label}
                        </dt>
                        <dd className="text-white/90 font-medium">{value}</dd>
                      </div>
                    ))}
                  </dl>
                ) : (
                  <p className="text-xs text-white/70">
                    Camera details are not attached to this frame.
                  </p>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Image counter */}
          {images.length > 1 && (
            <div className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] inset-x-0 flex justify-center pointer-events-none z-[100001]">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="px-4 py-1.5 rounded-full bg-black/65 border border-gold/15 backdrop-blur-sm"
              >
                <span className="text-gold/75 text-xs tracking-widest font-medium">
                  {activeIndex + 1} / {images.length}
                </span>
              </motion.div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default ImageViewer
