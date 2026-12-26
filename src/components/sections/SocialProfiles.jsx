import React from 'react'
import { motion } from 'framer-motion'
import { FiMail, FiInstagram, FiYoutube, FiArrowUpRight } from 'react-icons/fi'
import { FaFacebookF, FaPinterestP, FaFlag } from 'react-icons/fa'
import { useInView } from '../../hooks/useInView'

const SOCIAL_PROFILES = [
  {
    name: 'Instagram',
    handle: '@rj.captures_',
    description: 'Daily reels & cinematic frames',
    cta: 'Follow',
    href: 'https://www.instagram.com/rj.captures_/',
    icon: FiInstagram,
    external: true,
  },
  {
    name: 'YouTube',
    handle: '@rohanjha9260',
    description: 'Visual stories & journey videos',
    cta: 'Subscribe',
    href: 'https://www.youtube.com/@rohanjha9260',
    icon: FiYoutube,
    external: true,
  },
  {
    name: 'Pinterest',
    handle: 'RJ Captures Boards',
    description: 'Curated moodboards & inspiration',
    cta: 'Explore',
    href: 'https://pin.it/ChesusyZS',
    icon: FaPinterestP,
    external: true,
  },
  {
    name: 'Facebook Page',
    handle: 'RJ Captures Official',
    description: 'Portfolio highlights & updates',
    cta: 'Visit Page',
    href: 'https://www.facebook.com/share/1AKTfYzjN3/',
    icon: FaFlag,
    external: true,
  },
  {
    name: 'Facebook',
    handle: 'Rohan Jha',
    description: 'Personal profile & community',
    cta: 'Connect',
    href: 'https://www.facebook.com/profile.php?id=61574357384042',
    icon: FaFacebookF,
    external: true,
  },
  {
    name: 'Email',
    handle: 'rjcaptures.photography@gmail.com',
    description: 'Bookings, prints & collaborations',
    cta: 'Send Email',
    href: 'mailto:rjcaptures.photography@gmail.com',
    icon: FiMail,
    external: false,
  },
]

export default function SocialProfiles() {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

  return (
    <section
      id="socials"
      ref={ref}
      className="relative py-14 sm:py-20 w-full md:w-[90%] lg:w-[80%] mx-auto px-4 sm:px-6 md:px-0 overflow-hidden"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[350px] bg-[radial-gradient(circle,rgba(212,175,55,0.07)_0%,transparent_70%)] rounded-full pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="text-left mb-8 sm:mb-12"
      >
        <span className="text-gold text-xs sm:text-sm tracking-[0.28em] font-semibold uppercase block mb-2">
          Follow &amp; Connect
        </span>
        <h2 className="font-playfair text-4xl sm:text-5xl md:text-6xl font-bold text-theme-text tracking-tight">
          Social Profiles
        </h2>
        <p className="text-sm sm:text-base text-theme-text-sec max-w-xl mt-3 font-light leading-relaxed">
          Follow my work across platforms for daily frames, stories, and direct inquiries.
        </p>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
        {SOCIAL_PROFILES.map((profile, index) => {
          const Icon = profile.icon
          return (
            <motion.a
              key={profile.name}
              href={profile.href}
              {...(profile.external
                ? { target: '_blank', rel: 'noopener noreferrer' }
                : {})}
              aria-label={`${profile.cta} on ${profile.name} (${profile.handle})`}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              className="group relative flex flex-col justify-between p-3.5 sm:p-6 rounded-2xl bg-theme-card border border-theme-border hover:border-gold/60 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold shadow-sm hover:shadow-gold-sm transition-all duration-300 cursor-pointer min-w-0"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-3 sm:mb-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-black group-hover:scale-105 transition-all duration-300 flex-shrink-0">
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <FiArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 text-theme-text-sec group-hover:text-gold group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300 flex-shrink-0" />
                </div>

                <h3 className="font-playfair text-base sm:text-xl font-bold text-theme-text group-hover:text-gold transition-colors leading-snug">
                  {profile.name}
                </h3>
                <p className="text-[11px] sm:text-sm font-medium text-theme-text mt-0.5 sm:mt-1 truncate">
                  {profile.handle}
                </p>
                <p className="text-[11px] sm:text-sm text-theme-text-sec font-light mt-1 sm:mt-1.5 leading-snug sm:leading-relaxed line-clamp-2">
                  {profile.description}
                </p>
              </div>

              <div className="mt-3.5 sm:mt-5 pt-2.5 sm:pt-3.5 border-t border-theme-border flex items-center justify-between gap-1">
                <span className="text-[10px] sm:text-xs font-semibold tracking-[0.12em] sm:tracking-[0.18em] uppercase text-gold truncate">
                  {profile.cta}
                </span>
                <span className="text-gold text-xs sm:text-sm font-sans transition-transform duration-300 group-hover:translate-x-1 flex-shrink-0">
                  →
                </span>
              </div>
            </motion.a>
          )
        })}
      </div>
    </section>
  )
}
