# AGENTS.md — Project Rules & Guardrails

## Architecture Constraints
- **Static export only:** `output: 'export'`, `images: { unoptimized: true }`, and `trailingSlash: true` in `next.config.ts`.
- **No `middleware.ts`:** Static export does not support Next.js middleware or server redirects.
- **No backend calls:** Do not add API routes, Server Actions, analytics trackers, or external form endpoints.

## Internationalization (`next-intl`)
- Supported locales: `en` (default, LTR) and `ar` (RTL).
- Routes: `/en` and `/ar` using `generateStaticParams` and `setRequestLocale(locale)`.
- All user-facing copy lives in `messages/en.json` and `messages/ar.json`. Never hardcode visible text in components.
- Use Tailwind **logical properties** (`ps-`, `pe-`, `ms-`, `me-`, `start-`, `end-`, `text-start`, `text-end`, `border-s-`, `border-e-`) instead of `left`/`right` so RTL mirrors naturally.
- Use directional transforms/icons carefully in RTL (e.g. `rtl:rotate-180` on forward arrows).

## Design Tokens
- Primary background: `#050508`
- Alternating section background: `#0A0A12`
- Primary accent purple: `#7C3AED` (hover `#6D28D9`)
- Gradient accent: `from-[#7C3AED] via-[#A855F7] to-[#06B6D4]`
- Fonts via `next/font/google`: `Poppins` (headings), `Inter` (body/UI), `Noto Sans Arabic` (Arabic UI/headings).
- Container width: `max-w-7xl mx-auto px-4 sm:px-6 md:px-12`.

## Non-Navigating Buttons
- Buttons/links representing other pages or WhatsApp must not navigate externally or trigger 404s. Render them as `<button type="button">` with matching visual classes and accessible labels.

## Verification
- After changes, run `npm run build` and verify zero TypeScript/ESLint/build errors and clean `out/` export.
