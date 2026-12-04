import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiArrowUp } from 'react-icons/hi'

const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false)
  const scrollTickRef = useRef(false)

  const toggleVisibility = () => {
    if (scrollTickRef.current) return
    scrollTickRef.current = true

    window.requestAnimationFrame(() => {
      scrollTickRef.current = false
      const shouldShow = window.scrollY > 300
      setIsVisible((prev) => (prev === shouldShow ? prev : shouldShow))
    })
  }

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  useEffect(() => {
    window.addEventListener('scroll', toggleVisibility, { passive: true })
    toggleVisibility()
    return () => {
      window.removeEventListener('scroll', toggleVisibility)
    }
  }, [])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          transition={{ duration: 0.3 }}
          onClick={scrollToTop}
          className="hidden md:flex fixed bottom-8 right-8 z-40 items-center justify-center"
          title="Back to top"
          aria-label="Back to top"
        >
          {/* Glow effect */}
          <div className="absolute inset-0 bg-gradient-gold rounded-full blur-xl opacity-50"></div>

          {/* Button */}
          <div className="relative w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-gradient-gold text-black flex items-center justify-center shadow-lg hover:shadow-gold-lg transition-all duration-300 hover:scale-110">
            <HiArrowUp className="w-5 h-5 sm:w-6 sm:h-6 font-bold" />
          </div>
        </motion.button>
      )}
    </AnimatePresence>
  )
}

export default BackToTop
