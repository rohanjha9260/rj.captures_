# Project State

## Status
- **GSD**: Initialized for `rj-captures` (brownfield)
- **Ponytail Mode**: `full` (active for this session)
- **Quality Gate**: `npm test` passing (`eslint .` + `vite build`)

## Completed Recently
- Mobile-first responsiveness across `320px+`, tablets (`768px`), and desktops (`1024px+`)
- Floating circular glass `BottomNav` (clean icon/label active state, no secondary pills)
- Settings dropdown (desktop) & clean borderless Settings section inside mobile drawer (Dark/Light Mode + Download App)
- Full-circle `RJ` monogram logo + cache-busted PWA assets (`?v=4`)
- Service worker upgrade hardening (`cache: 'reload'`, bounded network-first timeout, content-hashed `CACHE_NAME`)
- Full modal/drawer/menu accessibility (`role="dialog"` / `role="menu"`, focus trap, `inert`, `Escape`, focus restoration, `md` breakpoint reset)

## Pending / Next Up
1. Set live production HTTPS domain for `og:image` / `twitter:image` in `index.html`
2. Replace deprecated YouTube `listType=user_uploads` embed in `About.jsx` with a video/playlist ID
3. Database + cloud storage setup for 500+ photos (Supabase PostgreSQL + Cloudflare R2 recommended)
