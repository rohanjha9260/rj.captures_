# Gemini AI Guidelines — RJ Captures

> **MANDATORY INSTRUCTION FOR GEMINI & ANTIGRAVITY AGENTS**:  
> **DO NOT scan, re-read, or crawl the entire codebase.** All architectural layouts, component APIs, theming rules, image pipelines, and developer playbooks are already documented in [`docs/PROJECT_OUTLINE.md`](docs/PROJECT_OUTLINE.md). Read that file first whenever you need context.

---

## ⚡ Quick Project Context

- **What is this?**: High-end cinematic photography portfolio and interactive AI guide website for **Rohan Jha** (based in Delhi, India).
- **Core Tech**: React 19 (`^19.2.4`), Vite 8 (`^8.0.1`), Tailwind CSS v3 (`^3.4.19`), Framer Motion 12 (`^12.38.0`), Swiper 12 (`^12.1.2`), Sharp (`^0.33.3`), Groq Cloud API (`openai/gpt-oss-120b`).
- **Aesthetic**: Signature dark mode (`#050505`, `#0a0a0a`) with warm gold accents (`#d4af37`) and a warm ivory/espresso Day Mode (`#faf8f5`, `#181512`, `#a6760a`), glassmorphism, mobile-first responsive layouts with a floating circular glass bottom dock, and installable PWA support.

---

## 🧭 File Navigation Index

| Need to know about... | Open this file |
|---|---|
| **Master Architecture & Specifications** | [`docs/PROJECT_OUTLINE.md`](docs/PROJECT_OUTLINE.md) |
| **Component Layout & Hierarchy** | [`src/App.jsx`](src/App.jsx) |
| **Theme System & CSS Variables** | [`src/index.css`](src/index.css) & [`src/context/ThemeContext.jsx`](src/context/ThemeContext.jsx) |
| **Tailwind Tokens & Config** | [`tailwind.config.js`](tailwind.config.js) |
| **Screen 1: Hero Carousel** | [`src/components/sections/Hero.jsx`](src/components/sections/Hero.jsx) |
| **Screen 2: Portfolio Categories & Lightbox** | [`src/components/sections/PortfolioSection.jsx`](src/components/sections/PortfolioSection.jsx) |
| **Screen 3: About & Journey Video** | [`src/components/sections/About.jsx`](src/components/sections/About.jsx) |
| **Screen 4: Instagram / Behold.so Feed** | [`src/components/sections/InstagramFeed.jsx`](src/components/sections/InstagramFeed.jsx) |
| **Screen 5: Contact Form** | [`src/components/sections/Contact.jsx`](src/components/sections/Contact.jsx) |
| **Desktop/Mobile Navbar & Settings Menu** | [`src/components/layout/Navbar.jsx`](src/components/layout/Navbar.jsx) |
| **Mobile Floating Glass Dock** | [`src/components/layout/BottomNav.jsx`](src/components/layout/BottomNav.jsx) |
| **Footer (Mobile Centered / PC 2-Side)** | [`src/components/layout/Footer.jsx`](src/components/layout/Footer.jsx) |
| **AI Chatbot Logic & API** | [`src/components/ui/ChatBot.jsx`](src/components/ui/ChatBot.jsx) |
| **Fullscreen Lightbox** | [`src/components/ui/ImageViewer.jsx`](src/components/ui/ImageViewer.jsx) |
| **PWA Manifest & Service Worker** | [`public/manifest.webmanifest`](public/manifest.webmanifest), [`public/sw.js`](public/sw.js), [`vite.config.js`](vite.config.js) |
| **Image Optimization Script** | [`scripts/convert-images.js`](scripts/convert-images.js) |

---

## 🛑 Strict Constraints & Development Rules

1. **Theme Compliance**: Never hardcode pure white or pure black backgrounds outside always-dark photography overlays (`#home`, fullscreen modals). Use `bg-theme-bg`, `bg-theme-card`, `bg-theme-nav`, `text-theme-text`, `text-theme-text-sec`, `border-theme-border`, `text-gold`, and `--color-about-fade`. Scrolled headers and bottom docks adapt via `bg-theme-nav` and `text-theme-text`.
2. **Asset Handling & PWA**: All portfolio photos are stored as WebP in `public/images/<category>/` with `-thumb.webp` previews for grids and full-res files for `ImageViewer`. Brand emblem assets live at `public/images/logo.webp`, `public/favicon.png`, `public/pwa-192x192.png`, and `public/pwa-512x512.png`. Do not introduce broken external placeholder links (`unsplash.com`, `placehold.co`). `vite.config.js` (`swPrecachePlugin`) injects emitted `.js`/`.css` bundles and a SHA-256 content-hashed `CACHE_NAME` into `dist/sw.js`.
3. **Secrets & Endpoints**: Keep `.env.local` private. Use `VITE_GROQ_API_KEY`, `VITE_INSTAGRAM_FEED_URL`, and `VITE_CONTACT_FORM_ENDPOINT`.
4. **Z-Index Discipline**:
   - `z-10`: Decorative background elements
   - `z-50`: Floating desktop Navbar (closed), mobile BottomNav glass dock (`md:hidden`), ChatBot launcher
   - `z-[60]` - `z-[100]`: Mobile drawer (`z-[60]`) and Navbar while drawer is open (`z-[70]`)
   - `z-[99999]`: Fullscreen Lightbox (`ImageViewer.jsx`) and modal dialogs (Install Guide, Video Modal, Gallery Overlay)
   - `z-[999999]`: Initial LoadingScreen (skipped automatically in standalone PWA mode)
5. **Accessibility Standards**:
   - Interactive cards/triggers must use `<button type="button">` or `<motion.button>` with `aria-label` and `focus-visible:ring-2 focus-visible:ring-gold`.
   - Modals and mobile drawers require `role="dialog"`, `aria-modal="true"`, focus trapping (`Tab`/`Shift+Tab`), `Escape` key dismissal, `inert` backgrounds where applicable, and focus restoration to a visible connected trigger on close.
   - Desktop Settings menu (`Navbar.jsx`) houses **Appearance** (Light/Dark Mode) and **Download App** using `role="menu"` / `role="menuitem"`, auto-focus on first item, `ArrowDown`/`ArrowUp`/`Home`/`End` navigation, and post-exit-animation focus restoration to the Settings button.
   - Form fields must have associated visible `<label htmlFor="...">` tags and use `text-base sm:text-sm` to prevent iOS Safari auto-zoom.
6. **Mobile-First Responsive Layout & Safe Areas**:
   - Keep container widths aligned across every section: `w-full md:w-[90%] lg:w-[80%] mx-auto px-4 sm:px-6 md:px-0`.
   - Floating triggers and bottom-anchored sections (`Hero.jsx` from `0px` through `sm`) must respect `env(safe-area-inset-bottom)` so they don't collide with the mobile glass dock or iOS home indicator.
   - Close/reset responsive overlays (`Navbar` mobile drawer & desktop Settings menu) cleanly when crossing the `md` (`768px`) breakpoint.

---

## 📐 Coding Style & Anti-Hallucination Guidelines

### Component Architecture & Imports
- 1 component per file in standard directories (`src/components/sections/`, `src/components/layout/`, `src/components/ui/`).
- Export using `export default function ComponentName(...)`.
- Keep imports ordered: React & hooks ➔ third-party packages ➔ custom hooks & context ➔ subcomponents ➔ static assets/styles.

### Error Handling & Resilient State
- Never wipe entered `formData` on submission errors or network rejections. Retain state and display user-friendly error banners.
- Use nullish coalescing (`??`) for metrics so legitimate zero values (e.g. 0 followers) are preserved.

---

## 🛠️ Essential Commands

```bash
# Start local development server
npm run dev

# Run automated WebP image conversion for new photos
npm run convert-images

# Lint codebase (must be 0 errors, 0 warnings)
npm run lint

# Production bundle build
npm run build

# Preview production build locally
npm run preview

# Full validation (ESLint + production Vite build)
npm test
```



---

# Agent Instructions & Constraints

## Code Generation Rules
- Do NOT add dummy, mock, or placeholder code.
- Do NOT write unrequested comments, inline docs, or verbose logging.
- Do NOT rewrite entire files. Apply minimal, surgical diffs only to the requested lines.
- Do NOT create new utility files or dependencies without explicit permission.
- If context or requirements are ambiguous, STOP and ask for clarification instead of guessing.

## Quality Gates
- Every change must pass existing type checks and linters.
- Remove any unused imports, dead variables, and redundant logic before finishing the task.
