import React, { useEffect, useState, useRef } from 'react'
import { FiHome, FiUser, FiGrid, FiCompass, FiSend } from 'react-icons/fi'

const NAV_ITEMS = [
  { id: 'home', label: 'HOME', icon: FiHome, href: '#home' },
  { id: 'about', label: 'ABOUT', icon: FiUser, href: '#about' },
  { id: 'portfolio', label: 'WORK', icon: FiGrid, href: '#portfolio' },
  { id: 'instagram', label: 'JOURNEY', icon: FiCompass, href: '#instagram' },
  { id: 'contact', label: 'CONNECT', icon: FiSend, href: '#contact' },
]

export default function BottomNav() {
  const [activeTab, setActiveTab] = useState('home')
  const scrollTickRef = useRef(false)

  useEffect(() => {
    const handleScroll = () => {
      if (scrollTickRef.current) return
      scrollTickRef.current = true

      window.requestAnimationFrame(() => {
        scrollTickRef.current = false
        const scrollPosition = window.scrollY + window.innerHeight * 0.35

        let currentId = NAV_ITEMS[0].id
        let maxTop = -Infinity

        for (const item of NAV_ITEMS) {
          const element = document.getElementById(item.id)
          if (element) {
            const top = element.getBoundingClientRect().top + window.scrollY
            if (scrollPosition >= top && top >= maxTop) {
              maxTop = top
              currentId = item.id
            }
          }
        }

        setActiveTab((prev) => (prev === currentId ? prev : currentId))
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleClick = (e, href, id) => {
    e.preventDefault()
    setActiveTab(id)
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="md:hidden fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-3 right-3 sm:left-4 sm:right-4 z-50 pointer-events-none flex justify-center"
    >
      <div className="pointer-events-auto w-full max-w-sm flex items-center justify-between gap-0.5 sm:gap-1 px-1.5 sm:px-2 py-1.5 rounded-full bg-theme-nav/85 backdrop-blur-md border border-gold/25 shadow-[0_10px_28px_rgba(0,0,0,0.3)] transform-gpu">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          const isActive = activeTab === item.id

          return (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => handleClick(e, item.href, item.id)}
              className={`flex flex-col items-center justify-center flex-1 py-1.5 px-1 rounded-full transition-colors duration-300 relative group cursor-pointer ${
                isActive ? 'text-gold' : 'text-theme-text-sec hover:text-theme-text'
              }`}
            >
              <Icon
                className={`w-[18px] h-[18px] transition-transform duration-300 ${
                  isActive ? 'scale-110' : 'group-hover:scale-105'
                }`}
              />
              <span
                className={`text-[8px] min-[360px]:text-[9px] font-sans tracking-normal min-[360px]:tracking-wider uppercase mt-0.5 font-semibold transition-colors duration-300 whitespace-nowrap ${
                  isActive ? 'text-gold font-bold' : 'text-theme-text-sec'
                }`}
              >
                {item.label}
              </span>
            </a>
          )
        })}
      </div>
    </nav>
  )
}

