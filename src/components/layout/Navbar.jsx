import React, { useState, useEffect, useRef } from 'react'
import { HiX, HiMenu } from 'react-icons/hi'
import { FiSun, FiMoon, FiDownload, FiX, FiSettings } from 'react-icons/fi'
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
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)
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
  const settingsBtnRef = useRef(null)
  const settingsMenuRef = useRef(null)
  const restoreSettingsFocusRef = useRef(false)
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
      window.plausible?.('pwa_installed')
      window.gtag?.('event', 'pwa_installed')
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
    installTriggerRef.current = isOpen
      ? mobileMenuBtnRef.current
      : isSettingsOpen
        ? settingsBtnRef.current
        : e?.currentTarget || (typeof document !== 'undefined' ? document.activeElement : null)
    restoreSettingsFocusRef.current = false
    setIsSettingsOpen(false)
    setIsOpen(false)
    if (deferredPrompt) {
      window.plausible?.('pwa_install_prompt', { props: { mode: 'native' } })
      window.gtag?.('event', 'pwa_install_prompt', { mode: 'native' })
      deferredPrompt.prompt()
      const { outcome } = await deferredPrompt.userChoice
      if (outcome === 'accepted') {
        setIsInstalled(true)
      }
      setDeferredPrompt(null)
      return
    }
    window.plausible?.('pwa_install_prompt', { props: { mode: 'guide' } })
    window.gtag?.('event', 'pwa_install_prompt', { mode: 'guide' })
    setShowInstallGuide(true)
  }

  useEffect(() => {
    if (!isSettingsOpen) return

    const menuEl = settingsMenuRef.current
    const items = menuEl ? Array.from(menuEl.querySelectorAll('[role="menuitem"]')) : []
    items[0]?.focus()

    const mdQuery = window.matchMedia('(max-width: 767px)')
    const handleMediaChange = (e) => {
      if (e.matches) {
        restoreSettingsFocusRef.current = false
        setIsSettingsOpen(false)
      }
    }

    const handleClickOutside = (e) => {
      if (
        settingsMenuRef.current &&
        !settingsMenuRef.current.contains(e.target) &&
        !settingsBtnRef.current?.contains(e.target)
      ) {
        restoreSettingsFocusRef.current = false
        setIsSettingsOpen(false)
      }
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        restoreSettingsFocusRef.current = true
        setIsSettingsOpen(false)
        return
      }
      if (!menuEl) return
      const menuItems = Array.from(menuEl.querySelectorAll('[role="menuitem"]'))
      if (menuItems.length === 0) return

      const currentIdx = menuItems.indexOf(document.activeElement)
      if (e.key === 'ArrowDown') {
        e.preventDefault()
        menuItems[(currentIdx + 1) % menuItems.length].focus()
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        menuItems[(currentIdx - 1 + menuItems.length) % menuItems.length].focus()
      } else if (e.key === 'Home') {
        e.preventDefault()
        menuItems[0].focus()
      } else if (e.key === 'End') {
        e.preventDefault()
        menuItems[menuItems.length - 1].focus()
      }
    }

    mdQuery.addEventListener('change', handleMediaChange)
    document.addEventListener('mousedown', handleClickOutside)
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      mdQuery.removeEventListener('change', handleMediaChange)
      document.removeEventListener('mousedown', handleClickOutside)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isSettingsOpen])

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
        className={`floating-nav fixed top-0 left-0 right-0 transition-[background-color,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen ? 'z-[70]' : 'z-50'
        } ${
          isScrolled && !isOpen
            ? 'scrolled bg-theme-nav backdrop-blur-md border-b border-theme-border shadow-lg'
            : 'bg-transparent'
        }`}
      >
        <div className="w-full md:w-[90%] lg:w-[80%] mx-auto px-4 sm:px-6 md:px-0">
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
                  className={`text-xs sm:text-sm font-semibold tracking-[0.18em] sm:tracking-[0.25em] whitespace-nowrap ${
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

              {/* Settings Dropdown (Desktop) */}
              <div className="relative ml-2">
                <motion.button
                  ref={settingsBtnRef}
                  type="button"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: NAV_LINKS.length * 0.08 }}
                  onClick={() => setIsSettingsOpen((prev) => !prev)}
                  className={`p-2 rounded-full hover:bg-gold/10 transition-all duration-300 text-gold hover:text-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold cursor-pointer ${
                    isSettingsOpen ? 'bg-gold/15' : ''
                  }`}
                  aria-label="Open settings menu"
                  aria-expanded={isSettingsOpen}
                  aria-haspopup="menu"
                  title="Settings"
                >
                  <FiSettings
                    className={`w-5 h-5 transition-transform duration-300 ${
                      isSettingsOpen ? 'rotate-45' : ''
                    }`}
                  />
                </motion.button>

                <AnimatePresence
                  onExitComplete={() => {
                    if (restoreSettingsFocusRef.current) {
                      restoreSettingsFocusRef.current = false
                      const btn = settingsBtnRef.current
                      if (btn?.isConnected && btn.offsetParent !== null) {
                        btn.focus()
                      }
                    }
                  }}
                >
                  {isSettingsOpen && (
                    <motion.div
                      ref={settingsMenuRef}
                      role="menu"
                      aria-label="Settings"
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.96 }}
                      transition={{ duration: 0.18 }}
                      className="absolute right-0 mt-3 w-52 rounded-2xl bg-theme-card border border-theme-border shadow-2xl backdrop-blur-xl p-2 z-50"
                    >
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          restoreSettingsFocusRef.current = true
                          setTheme(theme === 'dark' ? 'day' : 'dark')
                          setIsSettingsOpen(false)
                        }}
                        className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium text-theme-text hover:bg-gold/10 hover:text-gold transition-colors cursor-pointer"
                      >
                        <span className="flex items-center gap-2.5">
                          {theme === 'dark' ? (
                            <FiSun className="w-4 h-4 text-gold" />
                          ) : (
                            <FiMoon className="w-4 h-4 text-gold" />
                          )}
                          <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
                        </span>
                      </button>

                      {!isInstalled && (
                        <button
                          type="button"
                          role="menuitem"
                          onClick={handleInstallClick}
                          className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-medium text-theme-text hover:bg-gold/10 hover:text-gold transition-colors cursor-pointer mt-0.5"
                        >
                          <FiDownload className="w-4 h-4 text-gold" />
                          <span>Download App</span>
                        </button>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* ── Mobile Action Icon: Hamburger Menu ── */}
            <div className="md:hidden flex items-center">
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
            className="fixed inset-0 z-[60] md:hidden"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-theme-bg/98 backdrop-blur-md"
              onClick={() => setIsOpen(false)}
            />

            <div className="relative z-10 h-full w-full max-w-md mx-auto flex flex-col justify-between pt-24 sm:pt-28 pb-[max(2rem,env(safe-area-inset-bottom))] px-6 sm:px-8 overflow-y-auto">
              {/* Primary Navigation — Uniform Left-Aligned Rows */}
              <nav aria-label="Primary" className="flex flex-col space-y-1">
                {NAV_LINKS.map((link, index) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -8 }}
                    transition={{ duration: 0.22, delay: index * 0.04 }}
                  >
                    <a
                      ref={index === 0 ? firstMobileLinkRef : undefined}
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className="block py-3 font-playfair text-2xl font-medium text-theme-text hover:text-gold transition-colors duration-200 tracking-wide"
                    >
                      {link.name}
                    </a>
                  </motion.div>
                ))}
              </nav>

              {/* Settings — Matching Clean Borderless Rows */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: 0.2 }}
                className="mt-8 pt-2"
              >
                <span className="block text-[11px] tracking-[0.22em] uppercase font-medium text-theme-text-sec mb-2">
                  Settings
                </span>

                <button
                  type="button"
                  onClick={() => setTheme(theme === 'dark' ? 'day' : 'dark')}
                  className="group w-full flex items-center justify-between py-3 text-base font-medium text-theme-text hover:text-gold transition-colors duration-200 cursor-pointer text-left"
                >
                  <span className="flex items-center gap-3">
                    {theme === 'dark' ? (
                      <FiSun className="w-[18px] h-[18px] text-gold" />
                    ) : (
                      <FiMoon className="w-[18px] h-[18px] text-gold" />
                    )}
                    <span>Appearance</span>
                  </span>
                  <span className="text-xs font-sans text-theme-text-sec group-hover:text-gold transition-colors">
                    {theme === 'dark' ? 'Dark' : 'Light'}
                  </span>
                </button>

                {!isInstalled && (
                  <button
                    type="button"
                    onClick={handleInstallClick}
                    className="w-full flex items-center gap-3 py-3 text-base font-medium text-theme-text hover:text-gold transition-colors duration-200 cursor-pointer text-left"
                  >
                    <FiDownload className="w-[18px] h-[18px] text-gold" />
                    <span>Download App</span>
                  </button>
                )}

                <p className="mt-6 text-xs tracking-wider text-theme-text-sec">
                  RJ Captures · Delhi, India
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
