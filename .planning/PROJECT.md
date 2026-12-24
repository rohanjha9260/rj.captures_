# RJ Captures

## What This Is
Mobile-first cinematic photography portfolio and AI photography guide for **Rohan Jha** (`@rj.captures_`, Delhi, India).

## Core Value
Showcase 500+ photographs cleanly in full quality across mobile and desktop, tell the photographer's story, and convert visitors into direct inquiries.

## Current Architecture
- **Frontend**: React 19, Vite 8, Tailwind CSS v3, Framer Motion 12, React Icons
- **Themes**: Dark Mode (`#050505` / `#d4af37`) and warm Day Mode (`#faf8f5` / `#181512` / `#a6760a`)
- **PWA**: Installable manifest + `public/sw.js` with SHA-256 content-hashed `CACHE_NAME` injected by `vite.config.js` (`swPrecachePlugin`)
- **AI Guide**: `ChatBot.jsx` (Groq Cloud API)
- **Live Feed**: `InstagramFeed.jsx` (Behold.so with archive fallback)
- **Contact**: `Contact.jsx` (Formspree endpoint via `VITE_CONTACT_FORM_ENDPOINT`)

## Constraints
- Mobile-first (`px-4 sm:px-6 md:px-0`, `md:w-[90%] lg:w-[80%]`) with `env(safe-area-inset-bottom)`
- Semantic theme tokens only outside `#home` and fullscreen modals
- Keep `.env.local` private
- Quality gate: `npm test` (`eslint .` with 0 errors/warnings + `vite build`)
