# Project Brief — ZS Digitals Homepage Clone

## Purpose
Educational vibe-coding exercise focused on the **end-to-end build process**:
1. Spec & guardrails (`BRIEF.md`, `AGENTS.md`)
2. Static Next.js scaffold + Git history
3. Design tokens + static bilingual i18n (`en` default at `/en`, `ar` RTL at `/ar`)
4. Vertical-slice UI implementation
5. Visual & technical QA
6. GitHub push & Vercel deployment (after visual approval)

## Scope
- **In scope:** Homepage only, cloned from `https://zsdigitals.online/`.
- **Tech stack:** Next.js (App Router) + Tailwind CSS + TypeScript + `next-intl` (static export via `output: 'export'`).
- **Languages:**
  - English (`/en`, LTR, default) — pixel-level parity target with the reference site.
  - Arabic (`/ar`, RTL) — clean translation with visual and layout parity in RTL.
- **Interactivity rules:**
  - Language switcher toggles between `/en` and `/ar`.
  - `More` dropdown and mobile menu toggle cleanly (with keyboard support).
  - Scroll progress bar tracks vertical scroll.
  - Newsletter form displays a local confirmation message without backend calls.
  - All other navigation items, CTA buttons, footer links, social icons, and the floating WhatsApp button remain visually identical **non-navigating controls** (no external URLs, no real phone number, no 404s).
- **Out of scope:** Secondary pages (`/services`, `/portfolio`, `/case-studies`, `/about`, `/careers`, `/contact`), backend APIs, analytics (PostHog), or auth.

## Definition of Done
- `npm run build` succeeds and emits static output in `out/` containing `/en/index.html` and `/ar/index.html`.
- All image assets load locally from `public/images/` with zero broken paths or external image dependencies.
- Both `/en` (LTR) and `/ar` (RTL) render cleanly on desktop (`1440px`) and mobile (`390px`) with zero console errors.
- Language switcher switches cleanly between `/en` and `/ar`.
- Root `/` redirects cleanly to `/en/`.
