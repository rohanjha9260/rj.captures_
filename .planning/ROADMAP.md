# Roadmap — RJ Captures

## Milestone 1: Mobile-First Portfolio & PWA (Complete)
- [x] Day Mode redesign with semantic theme tokens
- [x] Installable PWA manifest, icons, and content-hashed service worker
- [x] Floating circular glass mobile dock & clean Settings menu in `Navbar.jsx`
- [x] Responsive alignment across mobile, tablet, and desktop
- [x] Full keyboard/ARIA accessibility pass & `npm test` validation

## Milestone 2: Production Polish (Next)
- [ ] Configure live HTTPS domain for `og:image` and `twitter:image` in `index.html`
- [ ] Update `About.jsx` journey modal embed to a valid YouTube video/playlist ID

## Milestone 3: Cloud Media & Database (Planned)
- [ ] Provision Supabase (PostgreSQL + Auth) & Cloudflare R2 (or Supabase Storage)
- [ ] Batch-optimize and migrate 500+ photographs out of `public/images/`
- [ ] Wire paginated category galleries (`24` photos/page) in `PortfolioSection.jsx`
