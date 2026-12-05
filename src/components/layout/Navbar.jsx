import React, { useState, useEffect, useRef } from 'react'
import { HiX, HiMenu } from 'react-icons/hi'
import { FiSun, FiMoon, FiDownload, FiX } from 'react-icons/fi'
import { motion, AnimatePresence } from 'framer-motion'
import { useTheme } from '../../hooks/useTheme'

const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Portfolio', href: '#portfolio' },
  { name: 'Journey', href: '#instagram' },
  { name: 'Connect', href: '#contact' },
]

export default function Navbar({ isScrolled }) {
  const [isOpen, setIsOpen] = useState(false)
  const [deferredPrompt, setDeferredPrompt] = useState(null)
  const [isInstalled, setIsInstalled] = useState(() => {
    if (typeof window === 'undefined') return false
    return (
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true
    )
  })
  const [showInstallGuide, setShowInstallGuide] = useState(false)
  const installCloseBtnRef = useRef(null)
  const installDialogRef = useRef(null)
  const installTriggerRef = useRef(null)
  const wasInstallGuideOpenRef = useRef(false)
  const mobileMenuBtnRef = useRef(null)
  const mobileDrawerRef = useRef(null)
  const firstMobileLinkRef = useRef(null)
  const wasMobileOpenRef = useRef(false)
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault()
      setDeferredPrompt(e)
    }
    const handleAppInstalled = () => {
      setIsInstalled(true)
      setDeferredPrompt(null)
      setShowInstallGuide(false)
    }

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
    window.addEventListener('appinstalled', handleAppInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
      window.removeEventListener('appinstalled', handleAppInstalled)
    }
  }, [])

  useEffect(() => {
    if (!showInstallGuide) {
      if (wasInstallGuideOpenRef.current) {
        wasInstallGuideOpenRef.current = false
        const trigger = installTriggerRef.current
        if (trigger && trigger.isConnected) {
          trigger.focus()
        }
        installTriggerRef.current = null
      }
      return
    }

    wasInstallGuideOpenRef.current = true
    installCloseBtnRef.current?.focus()

    const dialogEl = installDialogRef.current
    const siblings = dialogEl?.parentElement
      ? Array.from(dialogEl.parentElement.children).filter(
          (child) => child !== dialogEl && !child.contains(dialogEl)
        )
      : []
    const prevInert = siblings.map((el) => el.inert)
    siblings.forEach((el) => {
      el.inert = true
    })

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setShowInstallGuide(false)
        return
      }
      if (e.key === 'Tab' && dialogEl) {
        const focusables = Array.from(
          dialogEl.querySelectorAll(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        )
        if (focusables.length === 0) {
          e.preventDefault()
          return
        }
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey) {
          if (document.activeElement === first || !dialogEl.contains(document.activeElement)) {
            e.preventDefault()
            last.focus()
          }
        } else if (document.activeElement === last || !dialogEl.contains(document.activeElement)) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      siblings.forEach((el, idx) => {
        el.inert = prevInert[idx]
      })
    }
  }, [showInstallGuide])

  const handleInstallClick = async (e) => {
    installTriggerRef.current =
      e?.currentTarget || (typeof document !== 'undefined' ? document.activeElement : null)
    setIsOpen(false)
    if (deferredPrompt) {
      deferredPrompt.prompt()
      const { outcome } = await deferredPrompt.userChoice
      if (outcome === 'accepted') {
        setIsInstalled(true)
      }
      setDeferredPrompt(null)
      return
    }
    setShowInstallGuide(true)
  }

  useEffect(() => {
    const handleScroll = () => {
      if (isOpen) setIsOpen(false)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = ''
      if (wasMobileOpenRef.current) {
        wasMobileOpenRef.current = false
        const btn = mobileMenuBtnRef.current
        if (btn?.isConnected && btn.offsetParent !== null) {
          btn.focus()
        }
      }
      return
    }

    const mdQuery = window.matchMedia('(min-width: 768px)')
    const handleMediaChange = (e) => {
      if (e.matches) {
        setIsOpen(false)
      }
    }
    mdQuery.addEventListener('change', handleMediaChange)

    if (mdQuery.matches) {
      return () => {
        mdQuery.removeEventListener('change', handleMediaChange)
      }
    }

    wasMobileOpenRef.current = true
    document.body.style.overflow = 'hidden'
    firstMobileLinkRef.current?.focus()

    const handleKeyDown = (e) => {
      if (mdQuery.matches) return
      if (e.key === 'Escape') {
        setIsOpen(false)
        return
      }
      if (e.key === 'Tab' && mobileDrawerRef.current) {
        const focusables = Array.from(
          mobileDrawerRef.current.querySelectorAll('a[href], button:not([disabled])')
        )
        if (focusables.length === 0) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey) {
          if (
            document.activeElement === first ||
            !mobileDrawerRef.current.contains(document.activeElement)
          ) {
            e.preventDefault()
            last.focus()
          }
        } else if (
          document.activeElement === last ||
          !mobileDrawerRef.current.contains(document.activeElement)
        ) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = ''
      mdQuery.removeEventListener('change', handleMediaChange)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    setIsOpen(false)
    const el = document.querySelector(href)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <nav
        className={`floating-nav fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'scrolled bg-theme-nav backdrop-blur-xl border-b border-theme-border shadow-lg'
            : 'bg-transparent'
        }`}
      >
        <div className="w-full md:w-[80%] mx-auto px-6 md:px-0">
          <div className="flex justify-between items-center h-20 sm:h-24">
            {/* ── Brand Logo: RJ Captures (Gold Circle Badge + RJ CAPTURES) ── */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex-shrink-0"
            >
              <a
                href="#home"
                onClick={(e) => handleNavClick(e, '#home')}
                className="flex items-center gap-3 group cursor-pointer"
                aria-label="RJ Captures Home"
              >
                <img
                  src="/images/logo.webp?v=4"
                  alt="RJ Captures Logo"
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-full object-cover border border-gold/40 shadow-gold-glow flex-shrink-0 group-hover:scale-105 transition-transform duration-300"
                />
                <span
                  className={`text-xs sm:text-sm font-semibold tracking-[0.25em] ${
                    isScrolled ? 'text-theme-text' : 'text-white'
                  } group-hover:text-gold transition-colors duration-300 font-sans uppercase`}
                >
                  RJ CAPTURES
                </span>
              </a>
            </motion.div>

            {/* ── Desktop Navigation (PC) ── */}
            <div className="hidden md:flex items-center space-x-2">
              {NAV_LINKS.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className={`underline-animation px-4 py-2 rounded-md text-xs font-semibold tracking-widest uppercase transition-colors duration-300 ${
                    isScrolled
                      ? 'text-theme-text hover:text-gold'
                      : 'text-white/90 hover:text-gold'
                  }`}
                >
                  {link.name}
                </motion.a>
              ))}

              {/* Theme Toggle Button (Desktop) */}
              <motion.button
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: NAV_LINKS.length * 0.08 }}
                onClick={() => setTheme(theme === 'dark' ? 'day' : 'dark')}
                className="ml-4 p-2 rounded-full hover:bg-gold/10 transition-all duration-300 text-gold hover:text-gold-light cursor-pointer"
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? (
                  <FiSun className="w-5 h-5" />
                ) : (
                  <FiMoon className="w-5 h-5" />
                )}
              </motion.button>

              {/* PWA Download / Install App Button (Desktop) */}
              {!isInstalled && (
                <motion.button
                  type="button"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: (NAV_LINKS.length + 1) * 0.08 }}
                  onClick={handleInstallClick}
                  className="ml-2 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-gold/45 bg-gold/10 hover:bg-gold hover:text-black text-gold text-[11px] font-semibold tracking-widest uppercase transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold cursor-pointer"
                  aria-label="Download RJ Captures App"
                  title="Install RJ Captures App"
                >
                  <FiDownload className="w-3.5 h-3.5" />
                  <span>App</span>
                </motion.button>
              )}
            </div>

            {/* ── Mobile Action Icons: App Download, Sun & Hamburger ── */}
            <div className="md:hidden flex items-center space-x-2">
              {!isInstalled && (
                <motion.button
                  type="button"
                  onClick={handleInstallClick}
                  className="p-2 text-gold hover:text-gold-light transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-lg cursor-pointer"
                  aria-label="Download RJ Captures App"
                  title="Install App"
                >
                  <FiDownload className="w-5 h-5" />
                </motion.button>
              )}

              {/* Theme Toggle */}
              <motion.button
                onClick={() => setTheme(theme === 'dark' ? 'day' : 'dark')}
                className="p-2 text-gold hover:text-gold-light transition-colors cursor-pointer"
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? (
                  <FiSun className="w-5 h-5" />
                ) : (
                  <FiMoon className="w-5 h-5" />
                )}
              </motion.button>

              {/* Hamburger Button */}
              <motion.button
                ref={mobileMenuBtnRef}
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className={`relative w-10 h-10 flex items-center justify-center rounded-xl border border-gold/35 hover:border-gold/70 transition-all duration-300 ${
                  isScrolled ? 'bg-theme-card/80' : 'bg-black/25'
                } backdrop-blur-md cursor-pointer`}
                whileTap={{ scale: 0.92 }}
                aria-label="Toggle menu"
              >
                <AnimatePresence mode="wait">
                  {isOpen ? (
                    <motion.div
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <HiX className="h-5 w-5 text-gold" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="flex items-center justify-center"
                    >
                      <HiMenu className="h-5 w-5 text-gold" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </div>
        </div>
      </nav>

      {/* ── Mobile Navigation Drawer ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={mobileDrawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation Menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 md:hidden"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-theme-bg/95 backdrop-blur-xl"
              onClick={() => setIsOpen(false)}
            />

            <div className="relative z-10 h-full flex flex-col items-center justify-center px-6">
              <motion.div className="space-y-4 text-center">
                {NAV_LINKS.map((link, index) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3, delay: index * 0.08 }}
                  >
                    <a
                      ref={index === 0 ? firstMobileLinkRef : undefined}
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className="block px-8 py-3 text-2xl font-playfair font-semibold text-theme-text hover:text-gold transition-colors duration-300 tracking-wider"
                    >
                      {link.name}
                    </a>
                  </motion.div>
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="mt-12 text-center"
              >
                <p className="text-gold/60 text-xs tracking-[0.25em] uppercase font-medium">
                  Capturing Nature · Sky · Village Life
                </p>
                <p className="text-theme-text-sec text-[10px] tracking-wider mt-2">
                  Delhi, India
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── PWA Install Instructions Dialog (Fallback for iOS/Safari & Manual Install) ── */}
      <AnimatePresence>
        {showInstallGuide && (
          <motion.div
            ref={installDialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Install RJ Captures App"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowInstallGuide(false)}
            className="fixed inset-0 z-[99999] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xs sm:max-w-sm rounded-2xl bg-theme-card border border-theme-border p-5 shadow-2xl text-theme-text relative"
            >
              <button
                ref={installCloseBtnRef}
                type="button"
                onClick={() => setShowInstallGuide(false)}
                aria-label="Close install instructions"
                className="absolute top-3.5 right-3.5 p-1.5 rounded-full hover:bg-gold/10 text-theme-text-sec hover:text-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold cursor-pointer"
              >
                <FiX className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2.5 mb-4">
                <FiDownload className="w-4 h-4 text-gold" />
                <h3 className="font-playfair text-base font-bold text-theme-text">
                  Install App
                </h3>
              </div>

              <div className="space-y-2.5 text-xs text-theme-text-sec">
                <p>
                  <span className="font-semibold text-theme-text">Chrome / Edge:</span>{' '}
                  Menu <span className="text-gold">⋮</span> → <span className="text-theme-text">Install app</span>
                </p>
                <p>
                  <span className="font-semibold text-theme-text">iOS Safari:</span>{' '}
                  <span className="text-gold">Share</span> → <span className="text-theme-text">Add to Home Screen</span>
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
