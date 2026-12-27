import React from 'react'
import { FiInstagram, FiYoutube } from 'react-icons/fi'
import { FaFacebookF, FaPinterestP, FaFlag, FaFlickr } from 'react-icons/fa'

const SOCIALS = [
  { icon: FiInstagram, url: 'https://www.instagram.com/rj.captures_/', name: 'Instagram', external: true },
  { icon: FiYoutube, url: 'https://www.youtube.com/@rohanjha9260', name: 'YouTube', external: true },
  { icon: FaPinterestP, url: 'https://pin.it/ChesusyZS', name: 'Pinterest', external: true },
  { icon: FaFlag, url: 'https://www.facebook.com/share/1AKTfYzjN3/', name: 'Facebook Page', external: true },
  { icon: FaFacebookF, url: 'https://www.facebook.com/profile.php?id=61574357384042', name: 'Facebook', external: true },
  { icon: FaFlickr, url: 'https://www.flickr.com/people/205114989@N07/', name: 'Flickr', external: true },
]

const QUICK_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Portfolio', href: '#portfolio' },
  { name: 'Journey', href: '#instagram' },
  { name: 'Connect', href: '#contact' },
]

const SPECIALITIES = [
  { name: 'Nature Photography', href: '#portfolio' },
  { name: 'Sky & Sunsets', href: '#portfolio' },
  { name: 'Village Life', href: '#portfolio' },
  { name: 'Travel Stories', href: '#portfolio' },
  { name: 'Portrait Moments', href: '#portfolio' },
]

export default function Footer() {
  const handleNavClick = (e, href) => {
    e.preventDefault()
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="relative bg-theme-bg-sec pt-12 sm:pt-16 pb-[calc(6.5rem+env(safe-area-inset-bottom))] md:pb-14 px-4 sm:px-6 md:px-0 overflow-hidden">

      <div className="w-full md:w-[90%] lg:w-[80%] mx-auto flex flex-col items-center text-center md:block md:text-left">
        {/* Main Responsive Container: Centered Stack on Mobile, Balanced 2-Side Grid on PC */}
        <div className="w-full flex flex-col items-center md:grid md:grid-cols-12 md:gap-12 lg:gap-16 md:items-start">
          {/* Brand Lockup & Socials */}
          <div className="flex flex-col items-center text-center md:col-span-6 md:items-start md:text-left">
            <img
              src="/images/logo.webp?v=4"
              alt="RJ Captures Logo"
              className="w-16 h-16 rounded-full object-cover border border-gold/40 shadow-gold-sm mb-4"
            />

            <span className="font-playfair text-2xl sm:text-3xl font-bold text-theme-text tracking-[0.22em] uppercase">
              RJ Captures
            </span>

            {/* Flanked Subtitle */}
            <div className="flex items-center justify-center md:justify-start gap-3 mt-2 mb-5">
              <span className="w-8 sm:w-12 h-[1px] bg-gradient-to-r from-transparent to-gold/60 md:hidden" />
              <span className="text-[10px] sm:text-xs tracking-[0.3em] text-theme-text-sec uppercase font-sans">
                Cinematic Photography
              </span>
              <span className="w-8 sm:w-12 h-[1px] bg-gradient-to-l from-transparent to-gold/60" />
            </div>

            <p className="text-theme-text-sec text-xs sm:text-sm leading-relaxed mb-7 max-w-md font-light">
              Capturing cinematic stories of nature, atmospheric skies, and village culture. Preserving raw emotions and fleeting moments that deserve to last forever.
            </p>

            {/* Borderless Social Row with Vertical Gold Hairline Dividers */}
            <div className="flex items-center justify-center md:justify-start divide-x divide-gold/25">
              {SOCIALS.map((social, idx) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    {...(social.external
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                    aria-label={`Visit RJ Captures on ${social.name}`}
                    className={`py-1.5 text-theme-text-sec hover:text-gold transition-colors duration-200 flex items-center justify-center ${
                      idx === 0 ? 'pr-3 sm:pr-4 pl-3 sm:pl-4 md:pl-0' : 'px-3 sm:px-4'
                    }`}
                  >
                    <Icon className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Mobile Glowing Gold Horizontal Divider */}
          <div className="w-full max-w-md h-[1px] bg-gradient-to-r from-transparent via-gold/55 to-transparent my-8 md:hidden" />

          {/* 2-Column Navigation Links */}
          <div className="w-full max-w-md md:max-w-none md:col-span-6 grid grid-cols-2 gap-10 sm:gap-16 lg:gap-20 text-left md:justify-self-end md:w-auto mb-10 md:mb-0">
            {/* Quick Links */}
            <div>
              <h4 className="text-gold text-[11px] sm:text-xs font-semibold tracking-[0.25em] uppercase mb-4">
                Explore
              </h4>
              <ul className="space-y-3">
                {QUICK_LINKS.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className="group inline-flex items-center text-theme-text-sec hover:text-gold text-xs sm:text-sm transition-colors duration-200 font-light"
                    >
                      <span className="group-hover:translate-x-1 transition-transform duration-200">
                        {link.name}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Specialities */}
            <div>
              <h4 className="text-gold text-[11px] sm:text-xs font-semibold tracking-[0.25em] uppercase mb-4">
                Categories
              </h4>
              <ul className="space-y-3">
                {SPECIALITIES.map((item) => (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className="group inline-flex items-center text-theme-text-sec hover:text-gold text-xs sm:text-sm transition-colors duration-200 font-light"
                    >
                      <span className="group-hover:translate-x-1 transition-transform duration-200">
                        {item.name}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Signature */}
        <div className="w-full pt-4 md:pt-7 md:mt-10 flex flex-col md:flex-row md:justify-between items-center gap-2.5 text-xs text-theme-text-sec font-light">
          <p>
            &copy; {new Date().getFullYear()} RJ Captures • All stories and photographs preserved.
          </p>
          <div className="flex items-center justify-center gap-3">
            <span className="w-10 h-[1px] bg-gradient-to-r from-transparent to-gold/50 md:hidden" />
            <span className="font-playfair italic text-sm text-gold font-medium">
              Rohan Jha
            </span>
            <span className="w-10 h-[1px] bg-gradient-to-l from-transparent to-gold/50 md:hidden" />
          </div>
        </div>
      </div>
    </footer>
  )
}
